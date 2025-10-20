import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductsService } from '../../data/products';
import { Product } from 'src/app/interfaces/product.interface';
import { environment } from 'src/environments/environments';

@Component({
  selector: 'app-products-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="products-container">
      <h2>Ecommerce Products</h2>
      
      <!-- Environment Info -->
      <div class="environment-info">
        <h3>Environment Configuration</h3>
        <p><strong>Environment:</strong> {{ isProduction ? 'Production' : 'Development' }}</p>
        <p><strong>API Base URL:</strong> {{ apiBaseUrl }}</p>
        <p><strong>Assets URL:</strong> {{ assetsUrl }}</p>
        <p><strong>App Name:</strong> {{ appName }}</p>
        <p><strong>Version:</strong> {{ version }}</p>
      </div>

      <!-- Products List -->
      <div class="products-grid" *ngIf="products.length > 0; else loading">
        <div class="product-card" *ngFor="let product of products">
          <div class="product-image">
            <img [src]="product.image || '/assets/images/placeholder.jpg'" 
                 [alt]="product.name"
                 (error)="onImageError($event)">
          </div>
          <div class="product-info">
            <h3>{{ product.name }}</h3>
            <p class="product-description">{{ product.description }}</p>
            <div class="product-meta">
              <span class="product-category">{{ product.category }}</span>
              <span class="product-price">{{ product.price | currency:'BDT':'symbol':'1.0-0' }}</span>
            </div>
            <div class="product-status">
              <span [class]="product.inStock ? 'in-stock' : 'out-of-stock'">
                {{ product.inStock ? 'In Stock' : 'Out of Stock' }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <ng-template #loading>
        <div class="loading">
          <p>Loading products...</p>
        </div>
      </ng-template>

      <!-- Error Message -->
      <div *ngIf="error" class="error-message">
        <p>{{ error }}</p>
      </div>
    </div>
  `,
  styles: [`
    .products-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }

    .environment-info {
      background: #f5f5f5;
      padding: 15px;
      border-radius: 8px;
      margin-bottom: 30px;
      border-left: 4px solid #007bff;
    }

    .environment-info h3 {
      margin-top: 0;
      color: #007bff;
    }

    .environment-info p {
      margin: 5px 0;
    }

    .products-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 20px;
    }

    .product-card {
      border: 1px solid #ddd;
      border-radius: 8px;
      overflow: hidden;
      transition: box-shadow 0.3s ease;
    }

    .product-card:hover {
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    }

    .product-image {
      height: 200px;
      overflow: hidden;
    }

    .product-image img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .product-info {
      padding: 15px;
    }

    .product-info h3 {
      margin: 0 0 10px 0;
      color: #333;
    }

    .product-description {
      color: #666;
      font-size: 14px;
      margin-bottom: 15px;
    }

    .product-meta {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 10px;
    }

    .product-category {
      background: #e9ecef;
      padding: 4px 8px;
      border-radius: 4px;
      font-size: 12px;
      color: #495057;
    }

    .product-price {
      font-weight: bold;
      color: #28a745;
      font-size: 18px;
    }

    .product-status {
      margin-top: 10px;
    }

    .in-stock {
      color: #28a745;
      font-weight: bold;
    }

    .out-of-stock {
      color: #dc3545;
      font-weight: bold;
    }

    .loading, .error-message {
      text-align: center;
      padding: 40px;
    }

    .error-message {
      color: #dc3545;
      background: #f8d7da;
      border: 1px solid #f5c6cb;
      border-radius: 4px;
    }
  `]
})
export class ProductsListComponent implements OnInit {
  products: Product[] = [];
  error: string | null = null;
  
  // Environment properties
  isProduction = environment.production;
  apiBaseUrl = environment.apiBaseUrl;
  assetsUrl = environment.assetsUrl;
  appName = environment.appName;
  version = environment.version;

  constructor(private productsService: ProductsService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productsService.getAll().subscribe({
      next: (products) => {
        this.products = products;
        console.log('Products loaded:', products);
        console.log('Environment config:', environment);
      },
      error: (error) => {
        this.error = 'Failed to load products: ' + error.message;
        console.error('Error loading products:', error);
      }
    });
  }

  onImageError(event: any): void {
    event.target.src = '/assets/images/placeholder.jpg';
  }
}
