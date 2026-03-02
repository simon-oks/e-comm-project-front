import { Component, OnInit, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

export interface OrderItem {
  productId: string;
  name: string;
  imageId: string;
  category: string;
  price: number;
  quantity: number;
}

export type OrderStatus = 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled';

export interface PastOrder {
  id: string;
  reference: string;
  date: Date;
  items: OrderItem[];
  total: number;
  status: OrderStatus;
  address: string;
}

@Component({
  selector: 'app-order',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule],
  templateUrl: './order.html',
  styleUrls: ['./order.scss'],
})
export class Order implements OnInit {
  @Input() customerName = 'Jean Dupont';
  @Input() customerAddress = '12 rue de la Paix, 75001 Paris';
  @Input() customerEmail = 'jean@exemple.com';

  readonly IMAGE_BASE_URL = '/api/images';

  // Articles venant du panier (lecture seule)
  cartItems: OrderItem[] = MOCK_CART_ITEMS;

  // Formulaire de confirmation
  orderForm: FormGroup;

  // États
  isSubmitting = false;
  isConfirmed = false;
  confirmedReference = '';

  // Historique
  pastOrders: PastOrder[] = MOCK_PAST_ORDERS;
  expandedOrderId: string | null = null;

  readonly PAYMENT_METHODS = [
    { value: 'card', label: 'Carte bancaire' },
    { value: 'transfer', label: 'Virement bancaire' },
    { value: 'paypal', label: 'PayPal' },
  ];

  constructor(private fb: FormBuilder) {
    this.orderForm = this.fb.group({
      address: ['', Validators.required],
      paymentMethod: ['card', Validators.required],
      notes: [''],
    });
  }

  ngOnInit(): void {
    // Pré-remplir l'adresse depuis le profil client
    this.orderForm.patchValue({ address: this.customerAddress });
    // TODO: this.cartService.getSelectedItems() → this.cartItems
    // TODO: this.orderService.getHistory()      → this.pastOrders
  }

  // ── Getters ────────────────────────────────────────────
  get total(): number {
    return this.cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
  }

  get itemCount(): number {
    return this.cartItems.reduce((sum, i) => sum + i.quantity, 0);
  }

  isFieldInvalid(field: string): boolean {
    const c = this.orderForm.get(field)!;
    return c.invalid && (c.dirty || c.touched);
  }

  // ── Quantité ───────────────────────────────────────────
  increment(item: OrderItem): void {
    item.quantity++;
  }

  decrement(item: OrderItem): void {
    if (item.quantity > 1) item.quantity--;
  }

  // ── Confirmation ───────────────────────────────────────
  onConfirm(): void {
    if (this.orderForm.invalid) {
      this.orderForm.markAllAsTouched();
      return;
    }
    this.isSubmitting = true;

    // TODO: this.orderService.create({ items: this.cartItems, ...this.orderForm.value })
    setTimeout(() => {
      this.isSubmitting = false;
      this.isConfirmed = true;
      this.confirmedReference = 'CMD-' + Math.random().toString(36).substring(2, 8).toUpperCase();
    }, 1400);
  }

  onCancel(): void {
    // TODO: this.router.navigate(['/cart'])
    console.log('Annuler la commande');
  }

  // ── Historique ─────────────────────────────────────────
  toggleOrder(id: string): void {
    this.expandedOrderId = this.expandedOrderId === id ? null : id;
  }

  getStatusLabel(status: OrderStatus): string {
    const labels: Record<OrderStatus, string> = {
      pending: 'En attente',
      confirmed: 'Confirmée',
      shipped: 'Expédiée',
      delivered: 'Livrée',
      cancelled: 'Annulée',
    };
    return labels[status];
  }

  getImageUrl(imageId: string): string {
    return `${this.IMAGE_BASE_URL}/${imageId}`;
  }
}

// ── Mock data ──────────────────────────────────────────────
const MOCK_CART_ITEMS: OrderItem[] = [
  {
    productId: '1',
    name: 'Chemise Oxford',
    imageId: 'img-1',
    category: 'Vêtements',
    price: 89.9,
    quantity: 2,
  },
  {
    productId: '3',
    name: 'Montre Automatique',
    imageId: 'img-3',
    category: 'Accessoires',
    price: 349.0,
    quantity: 1,
  },
];

const MOCK_PAST_ORDERS: PastOrder[] = [
  {
    id: 'o1',
    reference: 'CMD-A3F8K2',
    date: new Date('2026-01-15'),
    status: 'delivered',
    address: '12 rue de la Paix, 75001 Paris',
    total: 274.9,
    items: [
      {
        productId: '2',
        name: 'Jean Slim',
        imageId: 'img-2',
        category: 'Vêtements',
        price: 119.0,
        quantity: 1,
      },
      {
        productId: '5',
        name: 'Sneakers Low',
        imageId: 'img-5',
        category: 'Chaussures',
        price: 145.0,
        quantity: 1,
      },
    ],
  },
  {
    id: 'o2',
    reference: 'CMD-B7X1P9',
    date: new Date('2025-12-03'),
    status: 'delivered',
    address: '12 rue de la Paix, 75001 Paris',
    total: 229.0,
    items: [
      {
        productId: '4',
        name: 'Sac en Cuir',
        imageId: 'img-4',
        category: 'Accessoires',
        price: 229.0,
        quantity: 1,
      },
    ],
  },
  {
    id: 'o3',
    reference: 'CMD-C2M5R7',
    date: new Date('2025-10-21'),
    status: 'cancelled',
    address: '5 avenue Montaigne, 75008 Paris',
    total: 349.0,
    items: [
      {
        productId: '3',
        name: 'Montre Automatique',
        imageId: 'img-3',
        category: 'Accessoires',
        price: 349.0,
        quantity: 1,
      },
    ],
  },
];
