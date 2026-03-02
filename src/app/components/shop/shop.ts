import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { Subject } from 'rxjs';
import { takeUntil, debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { Router } from '@angular/router';

export interface CategoryResponse {
  id: string;
  name: string;
}

export interface ProductResponse {
  id: string;
  name: string;
  description: string;
  price: number;
  category: CategoryResponse;
  imageId: string;
}

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './shop.html',
  styleUrls: ['./shop.scss'],
})
export class Shop implements OnInit, OnDestroy {
  cartCount = 0;
  private destroy$ = new Subject<void>();

  searchControl = new FormControl('');

  allProducts: ProductResponse[] = [];
  filteredProducts: ProductResponse[] = [];
  categories: CategoryResponse[] = [];
  selectedCategoryId: string | null = null;

  isLoading = true;
  addedToCart: Set<string> = new Set();

  // Base URL pour les images — à adapter selon votre API
  readonly IMAGE_BASE_URL = '/api/images';

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.loadProducts();

    this.searchControl.valueChanges
      .pipe(debounceTime(300), distinctUntilChanged(), takeUntil(this.destroy$))
      .subscribe(() => this.applyFilters());
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadProducts(): void {
    this.isLoading = true;

    // TODO: remplacer par votre service, ex:
    // this.productService.getAll().subscribe(products => { ... })
    setTimeout(() => {
      this.allProducts = MOCK_PRODUCTS;
      this.categories = [
        ...new Map(this.allProducts.map((p) => [p.category.id, p.category])).values(),
      ];
      this.filteredProducts = [...this.allProducts];
      this.isLoading = false;
    }, 800);
  }

  applyFilters(): void {
    const query = (this.searchControl.value ?? '').toLowerCase().trim();

    this.filteredProducts = this.allProducts.filter((product) => {
      const matchSearch =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.category.name.toLowerCase().includes(query);

      const matchCategory =
        !this.selectedCategoryId || product.category.id === this.selectedCategoryId;

      return matchSearch && matchCategory;
    });
  }

  selectCategory(categoryId: string | null): void {
    this.selectedCategoryId = categoryId;
    this.applyFilters();
  }

  getImageUrl(imageId: string): string {
    return `${this.IMAGE_BASE_URL}/${imageId}`;
  }

  addToCart(product: ProductResponse): void {
    this.cartCount++;
    this.addedToCart.add(product.id);
    // TODO: this.cartService.add(product)
    setTimeout(() => this.addedToCart.delete(product.id), 2000);
  }

  viewDetail(product: ProductResponse): void {
    // TODO: this.router.navigate(['/products', product.id])
    console.log('View detail:', product.id);
  }

  clearSearch(): void {
    this.searchControl.setValue('');
  }

  onCartClicked() {
    if (this.cartCount > 0) {
      this.router.navigate(['/app', 'cart']);
    }
  }
}

// ── Mock data (à supprimer quand le service est branché) ───
const MOCK_PRODUCTS: ProductResponse[] = [
  {
    id: '1',
    name: 'Chemise Oxford',
    description: 'Coupe classique, tissu premium 100% coton.',
    price: 89.9,
    category: { id: 'c1', name: 'Vêtements' },
    imageId: 'img-1',
  },
  {
    id: '2',
    name: 'Jean Slim',
    description: 'Denim stretch confortable pour toutes occasions.',
    price: 119.0,
    category: { id: 'c1', name: 'Vêtements' },
    imageId: 'img-2',
  },
  {
    id: '3',
    name: 'Montre Automatique',
    description: 'Mouvement mécanique, boîtier acier brossé.',
    price: 349.0,
    category: { id: 'c2', name: 'Accessoires' },
    imageId: 'img-3',
  },
  {
    id: '4',
    name: 'Sac en Cuir',
    description: 'Cuir pleine fleur, doublure en coton naturel.',
    price: 229.0,
    category: { id: 'c2', name: 'Accessoires' },
    imageId: 'img-4',
  },
  {
    id: '5',
    name: 'Sneakers Low',
    description: 'Semelle caoutchouc, tige en daim recyclé.',
    price: 145.0,
    category: { id: 'c3', name: 'Chaussures' },
    imageId: 'img-5',
  },
  {
    id: '6',
    name: 'Derby Cuir',
    description: 'Finition Goodyear welt, cuir de veau lisse.',
    price: 280.0,
    category: { id: 'c3', name: 'Chaussures' },
    imageId: 'img-6',
  },
];
