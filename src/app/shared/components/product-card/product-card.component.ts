import { Component, Input, Output, EventEmitter, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../../interfaces/user.interface';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="product-card" [class.loading]="isLoading()">
      <!-- Product Image -->
      <div class="product-image-container">
        <img 
          [src]="product.image || '/assets/images/placeholder.jpg'" 
          [alt]="product.name"
          class="product-image"
          (error)="onImageError($event)"
          (load)="onImageLoad()"
        >
        
        <!-- Image Overlay -->
        <div class="image-overlay">
          <button class="quick-view-btn" (click)="onQuickView()">
            <span class="btn-icon">👁️</span>
            Quick View
          </button>
        </div>
        
        <!-- Stock Badge -->
        <div class="stock-badge" [class.in-stock]="product.inStock" [class.out-of-stock]="!product.inStock">
          {{ product.inStock ? 'In Stock' : 'Out of Stock' }}
        </div>
        
        <!-- Wishlist Button -->
        <button class="wishlist-btn" (click)="onToggleWishlist()" [class.active]="isWishlisted()">
          <span class="wishlist-icon">{{ isWishlisted() ? '❤️' : '🤍' }}</span>
        </button>
      </div>

      <!-- Product Info -->
      <div class="product-info">
        <!-- Category -->
        <div class="product-category">{{ product.category }}</div>
        
        <!-- Product Name -->
        <h3 class="product-name">{{ product.name }}</h3>
        
        <!-- Description -->
        <p class="product-description" *ngIf="product.description">
          {{ product.description | slice:0:80 }}{{ product.description.length > 80 ? '...' : '' }}
        </p>
        
        <!-- Rating -->
        <div class="product-rating" *ngIf="showRating">
          <div class="stars">
            <span class="star" *ngFor="let star of getStars()" [class.filled]="star.filled">⭐</span>
          </div>
          <span class="rating-text">({{ rating }})</span>
        </div>
        
        <!-- Price -->
        <div class="product-price">
          <span class="current-price">{{ product.price | currency:'BDT':'symbol':'1.0-0' }}</span>
          <span class="original-price" *ngIf="originalPrice">{{ originalPrice | currency:'BDT':'symbol':'1.0-0' }}</span>
          <span class="discount" *ngIf="discountPercentage">{{ discountPercentage }}% OFF</span>
        </div>
        
        <!-- Actions -->
        <div class="product-actions">
          <button 
            class="btn btn-primary btn-full add-to-cart-btn"
            [disabled]="!product.inStock"
            (click)="onAddToCart()"
          >
            <span class="btn-icon">🛒</span>
            {{ product.inStock ? 'Add to Cart' : 'Out of Stock' }}
          </button>
          
          <button 
            class="btn btn-outline buy-now-btn"
            [disabled]="!product.inStock"
            (click)="onBuyNow()"
          >
            Buy Now
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .product-card {
      background: var(--white);
      border-radius: var(--radius-xl);
      box-shadow: var(--shadow-sm);
      overflow: hidden;
      transition: all var(--transition-normal);
      position: relative;
      height: 100%;
      display: flex;
      flex-direction: column;
      
      &:hover {
        box-shadow: var(--shadow-xl);
        transform: translateY(-4px);
        
        .image-overlay {
          opacity: 1;
        }
        
        .product-image {
          transform: scale(1.05);
        }
      }
      
      &.loading {
        .product-image {
          background: var(--gray-200);
          animation: pulse 1.5s ease-in-out infinite;
        }
      }
    }

    .product-image-container {
      position: relative;
      height: 200px;
      overflow: hidden;
      background: var(--gray-100);
    }

    .product-image {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transition: transform var(--transition-normal);
    }

    .image-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(0, 0, 0, 0.7);
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity var(--transition-normal);
    }

    .quick-view-btn {
      background: var(--white);
      color: var(--gray-800);
      border: none;
      padding: var(--space-3) var(--space-4);
      border-radius: var(--radius-lg);
      font-weight: var(--font-medium);
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: var(--space-2);
      transition: all var(--transition-fast);
      
      &:hover {
        background: var(--primary-color);
        color: var(--white);
        transform: translateY(-2px);
      }
    }

    .btn-icon {
      font-size: var(--text-sm);
    }

    .stock-badge {
      position: absolute;
      top: var(--space-3);
      left: var(--space-3);
      padding: var(--space-1) var(--space-2);
      border-radius: var(--radius-md);
      font-size: var(--text-xs);
      font-weight: var(--font-semibold);
      text-transform: uppercase;
      
      &.in-stock {
        background: var(--success-color);
        color: var(--white);
      }
      
      &.out-of-stock {
        background: var(--error-color);
        color: var(--white);
      }
    }

    .wishlist-btn {
      position: absolute;
      top: var(--space-3);
      right: var(--space-3);
      width: 36px;
      height: 36px;
      background: var(--white);
      border: none;
      border-radius: var(--radius-full);
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all var(--transition-fast);
      box-shadow: var(--shadow-sm);
      
      &:hover {
        background: var(--primary-color);
        transform: scale(1.1);
      }
      
      &.active {
        background: var(--error-color);
        color: var(--white);
      }
    }

    .wishlist-icon {
      font-size: var(--text-base);
    }

    .product-info {
      padding: var(--space-4);
      flex: 1;
      display: flex;
      flex-direction: column;
    }

    .product-category {
      font-size: var(--text-xs);
      color: var(--gray-500);
      text-transform: uppercase;
      font-weight: var(--font-medium);
      margin-bottom: var(--space-2);
    }

    .product-name {
      font-size: var(--text-base);
      font-weight: var(--font-semibold);
      color: var(--gray-900);
      margin-bottom: var(--space-2);
      line-height: 1.3;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .product-description {
      font-size: var(--text-sm);
      color: var(--gray-600);
      margin-bottom: var(--space-3);
      line-height: 1.4;
    }

    .product-rating {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      margin-bottom: var(--space-3);
    }

    .stars {
      display: flex;
      gap: 2px;
    }

    .star {
      font-size: var(--text-sm);
      opacity: 0.3;
      
      &.filled {
        opacity: 1;
      }
    }

    .rating-text {
      font-size: var(--text-xs);
      color: var(--gray-500);
    }

    .product-price {
      margin-bottom: var(--space-4);
    }

    .current-price {
      font-size: var(--text-lg);
      font-weight: var(--font-bold);
      color: var(--primary-color);
    }

    .original-price {
      font-size: var(--text-sm);
      color: var(--gray-500);
      text-decoration: line-through;
      margin-left: var(--space-2);
    }

    .discount {
      font-size: var(--text-xs);
      color: var(--success-color);
      font-weight: var(--font-semibold);
      margin-left: var(--space-2);
    }

    .product-actions {
      margin-top: auto;
      display: flex;
      flex-direction: column;
      gap: var(--space-2);
    }

    .add-to-cart-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: var(--space-2);
    }

    .buy-now-btn {
      font-size: var(--text-sm);
    }

    /* Responsive Design */
    @media (max-width: 768px) {
      .product-image-container {
        height: 180px;
      }
      
      .product-info {
        padding: var(--space-3);
      }
      
      .product-name {
        font-size: var(--text-sm);
      }
      
      .current-price {
        font-size: var(--text-base);
      }
    }

    @keyframes pulse {
      0%, 100% {
        opacity: 1;
      }
      50% {
        opacity: 0.5;
      }
    }
  `]
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Input() showRating = true;
  @Input() originalPrice?: number;
  
  @Output() addToCart = new EventEmitter<Product>();
  @Output() buyNow = new EventEmitter<Product>();
  @Output() quickView = new EventEmitter<Product>();
  @Output() toggleWishlist = new EventEmitter<Product>();

  isLoading = signal(false);
  isWishlisted = signal(false);
  rating = 4.5;

  get discountPercentage(): number | null {
    if (this.originalPrice && this.originalPrice > this.product.price) {
      return Math.round(((this.originalPrice - this.product.price) / this.originalPrice) * 100);
    }
    return null;
  }

  getStars(): Array<{ filled: boolean }> {
    const stars = [];
    const fullStars = Math.floor(this.rating);
    const hasHalfStar = this.rating % 1 >= 0.5;
    
    for (let i = 0; i < 5; i++) {
      stars.push({ filled: i < fullStars || (i === fullStars && hasHalfStar) });
    }
    
    return stars;
  }

  onImageError(event: any): void {
    event.target.src = '/assets/images/placeholder.jpg';
  }

  onImageLoad(): void {
    this.isLoading.set(false);
  }

  onAddToCart(): void {
    this.addToCart.emit(this.product);
  }

  onBuyNow(): void {
    this.buyNow.emit(this.product);
  }

  onQuickView(): void {
    this.quickView.emit(this.product);
  }

  onToggleWishlist(): void {
    this.isWishlisted.update(wishlisted => !wishlisted);
    this.toggleWishlist.emit(this.product);
  }
}
