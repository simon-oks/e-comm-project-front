import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

export interface CartItem {
  id: string;
  product: {
    id: string;
    name: string;
    description: string;
    price: number;
    category: { id: string; name: string };
    imageId: string;
  };
  quantity: number;
  addedAt: Date;
  selected: boolean;
}

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './cart.html',
  styleUrls: ['./cart.scss'],
})
export class Cart implements OnInit {
  @Input() customerName = 'Jean Dupont'; // TODO: injecter depuis AuthService

  readonly IMAGE_BASE_URL = '/api/images';

  items: CartItem[] = [];

  constructor(private router: Router) {}

  ngOnInit(): void {
    // TODO: remplacer par this.cartService.getItems()
    this.items = MOCK_CART_ITEMS;
  }

  // ── Sélection ──────────────────────────────────────────
  get allSelected(): boolean {
    return this.items.length > 0 && this.items.every((i) => i.selected);
  }

  get someSelected(): boolean {
    return this.items.some((i) => i.selected) && !this.allSelected;
  }

  get selectedCount(): number {
    return this.items.filter((i) => i.selected).length;
  }

  get selectedItems(): CartItem[] {
    return this.items.filter((i) => i.selected);
  }

  toggleAll(checked: boolean): void {
    this.items.forEach((i) => (i.selected = checked));
  }

  // ── Quantité ───────────────────────────────────────────
  increment(item: CartItem): void {
    item.quantity++;
    // TODO: this.cartService.updateQuantity(item.product.id, item.quantity)
  }

  decrement(item: CartItem): void {
    if (item.quantity > 1) {
      item.quantity--;
      // TODO: this.cartService.updateQuantity(item.product.id, item.quantity)
    }
  }

  // ── Suppression ────────────────────────────────────────
  remove(item: CartItem): void {
    this.items = this.items.filter((i) => i.id !== item.id);
    // TODO: this.cartService.remove(item.product.id)
  }

  removeSelected(): void {
    this.items = this.items.filter((i) => !i.selected);
  }

  // ── Totaux ─────────────────────────────────────────────
  get subtotal(): number {
    return this.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  }

  get selectedSubtotal(): number {
    return this.selectedItems.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  }

  // ── Actions ────────────────────────────────────────────
  getImageUrl(imageId: string): string {
    return `${this.IMAGE_BASE_URL}/${imageId}`;
  }

  onOrder(): void {
    if (this.selectedCount === 0) return;
    // TODO: this.orderService.create(this.selectedItems).subscribe(...)
    console.log('Commander:', this.selectedItems);
    this.router.navigate(['/app', 'order']);
  }
}

// ── Mock data ──────────────────────────────────────────────
const MOCK_CART_ITEMS: CartItem[] = [
  {
    id: 'ci-1',
    product: {
      id: '1',
      name: 'Chemise Oxford',
      description: 'Coupe classique, tissu premium.',
      price: 89.9,
      category: { id: 'c1', name: 'Vêtements' },
      imageId: 'img-1',
    },
    quantity: 2,
    addedAt: new Date('2026-02-20T10:30:00'),
    selected: false,
  },
  {
    id: 'ci-2',
    product: {
      id: '3',
      name: 'Montre Automatique',
      description: 'Mouvement mécanique, boîtier acier.',
      price: 349.0,
      category: { id: 'c2', name: 'Accessoires' },
      imageId: 'img-3',
    },
    quantity: 1,
    addedAt: new Date('2026-02-22T14:15:00'),
    selected: false,
  },
  {
    id: 'ci-3',
    product: {
      id: '5',
      name: 'Sneakers Low',
      description: 'Semelle caoutchouc, tige en daim.',
      price: 145.0,
      category: { id: 'c3', name: 'Chaussures' },
      imageId: 'img-5',
    },
    quantity: 1,
    addedAt: new Date('2026-02-25T09:00:00'),
    selected: false,
  },
];
