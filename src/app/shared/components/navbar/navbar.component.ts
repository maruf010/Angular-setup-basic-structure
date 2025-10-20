import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <!-- Top Bar -->
    <div class="top-bar">
      <div class="container">
        <div class="top-bar-content">
          <div class="top-bar-left">
            <span class="welcome-text">Welcome to Ecommerce Store</span>
          </div>
          <div class="top-bar-right">
            <div class="top-links">
              <a href="#" class="top-link">Help & Support</a>
              <a href="#" class="top-link">Track Order</a>
              <a href="#" class="top-link">Sell on Store</a>
            </div>
            <div class="language-selector">
              <select class="language-select">
                <option value="en">English</option>
                <option value="bn">বাংলা</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Main Navigation -->
    <nav class="navbar">
      <div class="container">
        <div class="navbar-content">
          <!-- Logo -->
          <div class="navbar-brand">
            <a routerLink="/" class="brand-link">
              <div class="brand-logo">
                <span class="logo-icon">🛒</span>
                <span class="logo-text">Ecommerce</span>
              </div>
            </a>
          </div>

          <!-- Search Bar -->
          <div class="navbar-search">
            <div class="search-container">
              <input 
                type="text" 
                class="search-input" 
                placeholder="Search for products, brands and more..."
                [(ngModel)]="searchQuery"
                (keyup.enter)="onSearch()"
              >
              <button class="search-btn" (click)="onSearch()">
                <span class="search-icon">🔍</span>
              </button>
            </div>
          </div>

          <!-- Navigation Links -->
          <div class="navbar-nav">
            <div class="nav-links">
              <a routerLink="/" class="nav-link" routerLinkActive="active">Home</a>
              <a routerLink="/products" class="nav-link" routerLinkActive="active">Products</a>
              <a routerLink="/about" class="nav-link" routerLinkActive="active">About</a>
            </div>
          </div>

          <!-- User Actions -->
          <div class="navbar-actions">
            <!-- Cart -->
            <div class="action-item cart-item">
              <a routerLink="/cart" class="action-link">
                <span class="action-icon">🛒</span>
                <span class="action-text">Cart</span>
                <span class="cart-badge" *ngIf="cartCount() > 0">{{ cartCount() }}</span>
              </a>
            </div>

            <!-- User Account -->
            <div class="action-item user-item" *ngIf="!isAuthenticated()">
              <a routerLink="/login" class="action-link">
                <span class="action-icon">👤</span>
                <span class="action-text">Login</span>
              </a>
            </div>

            <!-- User Menu -->
            <div class="action-item user-menu" *ngIf="isAuthenticated()">
              <div class="user-dropdown" (click)="toggleUserMenu()">
                <div class="user-avatar">
                  <span class="avatar-text">{{ getUserInitials() }}</span>
                </div>
                <span class="user-name">{{ getCurrentUserName() }}</span>
                <span class="dropdown-arrow">▼</span>
              </div>
              
              <!-- Dropdown Menu -->
              <div class="dropdown-menu" [class.show]="showUserMenu()">
                <div class="dropdown-header">
                  <div class="user-info">
                    <div class="user-avatar-large">
                      <span class="avatar-text-large">{{ getUserInitials() }}</span>
                    </div>
                    <div class="user-details">
                      <div class="user-name-large">{{ getCurrentUserName() }}</div>
                      <div class="user-email">{{ getCurrentUserEmail() }}</div>
                    </div>
                  </div>
                </div>
                <div class="dropdown-divider"></div>
                <div class="dropdown-items">
                  <a routerLink="/profile" class="dropdown-item">
                    <span class="item-icon">👤</span>
                    My Profile
                  </a>
                  <a routerLink="/orders" class="dropdown-item">
                    <span class="item-icon">📦</span>
                    My Orders
                  </a>
                  <a routerLink="/wishlist" class="dropdown-item">
                    <span class="item-icon">❤️</span>
                    Wishlist
                  </a>
                  <div class="dropdown-divider"></div>
                  <a routerLink="/admin/products" class="dropdown-item" *ngIf="isAdmin()">
                    <span class="item-icon">⚙️</span>
                    Admin Panel
                  </a>
                  <button class="dropdown-item logout-item" (click)="logout()">
                    <span class="item-icon">🚪</span>
                    Logout
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Mobile Menu Toggle -->
          <div class="mobile-menu-toggle" (click)="toggleMobileMenu()">
            <span class="hamburger-icon">☰</span>
          </div>
        </div>
      </div>
    </nav>

    <!-- Mobile Menu -->
    <div class="mobile-menu" [class.show]="showMobileMenu()">
      <div class="mobile-menu-content">
        <div class="mobile-search">
          <div class="search-container">
            <input 
              type="text" 
              class="search-input" 
              placeholder="Search products..."
              [(ngModel)]="searchQuery"
              (keyup.enter)="onSearch()"
            >
            <button class="search-btn" (click)="onSearch()">
              <span class="search-icon">🔍</span>
            </button>
          </div>
        </div>
        <div class="mobile-nav-links">
          <a routerLink="/" class="mobile-nav-link" (click)="closeMobileMenu()">Home</a>
          <a routerLink="/products" class="mobile-nav-link" (click)="closeMobileMenu()">Products</a>
          <a routerLink="/about" class="mobile-nav-link" (click)="closeMobileMenu()">About</a>
          <a routerLink="/cart" class="mobile-nav-link" (click)="closeMobileMenu()">Cart</a>
          <a routerLink="/login" class="mobile-nav-link" (click)="closeMobileMenu()" *ngIf="!isAuthenticated()">Login</a>
          <button class="mobile-nav-link logout-link" (click)="logout(); closeMobileMenu()" *ngIf="isAuthenticated()">Logout</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    /* Top Bar */
    .top-bar {
      background: var(--gray-800);
      color: var(--white);
      padding: var(--space-2) 0;
      font-size: var(--text-sm);
    }

    .top-bar-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .top-bar-left .welcome-text {
      color: var(--gray-300);
    }

    .top-bar-right {
      display: flex;
      align-items: center;
      gap: var(--space-6);
    }

    .top-links {
      display: flex;
      gap: var(--space-4);
    }

    .top-link {
      color: var(--gray-300);
      text-decoration: none;
      transition: color var(--transition-fast);
    }

    .top-link:hover {
      color: var(--white);
    }

    .language-selector .language-select {
      background: transparent;
      color: var(--gray-300);
      border: 1px solid var(--gray-600);
      border-radius: var(--radius-sm);
      padding: var(--space-1) var(--space-2);
      font-size: var(--text-xs);
    }

    /* Main Navigation */
    .navbar {
      background: var(--white);
      border-bottom: 1px solid var(--gray-200);
      box-shadow: var(--shadow-sm);
      position: sticky;
      top: 0;
      z-index: var(--z-sticky);
    }

    .navbar-content {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: var(--space-4) 0;
      gap: var(--space-6);
    }

    /* Brand */
    .navbar-brand .brand-link {
      text-decoration: none;
    }

    .brand-logo {
      display: flex;
      align-items: center;
      gap: var(--space-2);
    }

    .logo-icon {
      font-size: var(--text-2xl);
    }

    .logo-text {
      font-family: var(--font-family-secondary);
      font-size: var(--text-xl);
      font-weight: var(--font-bold);
      color: var(--primary-color);
    }

    /* Search Bar */
    .navbar-search {
      flex: 1;
      max-width: 600px;
    }

    .search-container {
      position: relative;
      display: flex;
    }

    .search-input {
      flex: 1;
      padding: var(--space-3) var(--space-4);
      border: 2px solid var(--primary-color);
      border-radius: var(--radius-lg) 0 0 var(--radius-lg);
      font-size: var(--text-base);
      outline: none;
    }

    .search-btn {
      padding: var(--space-3) var(--space-4);
      background: var(--primary-color);
      border: 2px solid var(--primary-color);
      border-radius: 0 var(--radius-lg) var(--radius-lg) 0;
      color: var(--white);
      cursor: pointer;
      transition: background-color var(--transition-fast);
    }

    .search-btn:hover {
      background: var(--primary-dark);
    }

    /* Navigation Links */
    .navbar-nav .nav-links {
      display: flex;
      gap: var(--space-6);
    }

    .nav-link {
      padding: var(--space-2) var(--space-3);
      color: var(--gray-700);
      text-decoration: none;
      font-weight: var(--font-medium);
      border-radius: var(--radius-md);
      transition: all var(--transition-fast);
    }

    .nav-link:hover,
    .nav-link.active {
      color: var(--primary-color);
      background: var(--gray-50);
    }

    /* User Actions */
    .navbar-actions {
      display: flex;
      align-items: center;
      gap: var(--space-4);
    }

    .action-item {
      position: relative;
    }

    .action-link {
      display: flex;
      align-items: center;
      gap: var(--space-1);
      padding: var(--space-2) var(--space-3);
      color: var(--gray-700);
      text-decoration: none;
      border-radius: var(--radius-md);
      transition: all var(--transition-fast);
    }

    .action-link:hover {
      color: var(--primary-color);
      background: var(--gray-50);
    }

    .action-icon {
      font-size: var(--text-lg);
    }

    .action-text {
      font-size: var(--text-sm);
      font-weight: var(--font-medium);
    }

    .cart-badge {
      position: absolute;
      top: -5px;
      right: -5px;
      background: var(--error-color);
      color: var(--white);
      font-size: var(--text-xs);
      font-weight: var(--font-bold);
      padding: 2px 6px;
      border-radius: var(--radius-full);
      min-width: 18px;
      text-align: center;
    }

    /* User Dropdown */
    .user-dropdown {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      padding: var(--space-2) var(--space-3);
      cursor: pointer;
      border-radius: var(--radius-md);
      transition: background-color var(--transition-fast);
    }

    .user-dropdown:hover {
      background: var(--gray-50);
    }

    .user-avatar {
      width: 32px;
      height: 32px;
      background: var(--primary-gradient);
      border-radius: var(--radius-full);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .avatar-text {
      color: var(--white);
      font-size: var(--text-sm);
      font-weight: var(--font-bold);
    }

    .user-name {
      font-size: var(--text-sm);
      font-weight: var(--font-medium);
      color: var(--gray-700);
    }

    .dropdown-arrow {
      font-size: var(--text-xs);
      color: var(--gray-500);
      transition: transform var(--transition-fast);
    }

    .user-dropdown:hover .dropdown-arrow {
      transform: rotate(180deg);
    }

    /* Dropdown Menu */
    .dropdown-menu {
      position: absolute;
      top: 100%;
      right: 0;
      background: var(--white);
      border: 1px solid var(--gray-200);
      border-radius: var(--radius-lg);
      box-shadow: var(--shadow-xl);
      min-width: 280px;
      opacity: 0;
      visibility: hidden;
      transform: translateY(-10px);
      transition: all var(--transition-normal);
      z-index: var(--z-dropdown);
    }

    .dropdown-menu.show {
      opacity: 1;
      visibility: visible;
      transform: translateY(0);
    }

    .dropdown-header {
      padding: var(--space-4);
      background: var(--gray-50);
      border-radius: var(--radius-lg) var(--radius-lg) 0 0;
    }

    .user-info {
      display: flex;
      align-items: center;
      gap: var(--space-3);
    }

    .user-avatar-large {
      width: 48px;
      height: 48px;
      background: var(--primary-gradient);
      border-radius: var(--radius-full);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .avatar-text-large {
      color: var(--white);
      font-size: var(--text-lg);
      font-weight: var(--font-bold);
    }

    .user-details {
      flex: 1;
    }

    .user-name-large {
      font-size: var(--text-base);
      font-weight: var(--font-semibold);
      color: var(--gray-900);
    }

    .user-email {
      font-size: var(--text-sm);
      color: var(--gray-600);
    }

    .dropdown-divider {
      height: 1px;
      background: var(--gray-200);
      margin: var(--space-2) 0;
    }

    .dropdown-items {
      padding: var(--space-2);
    }

    .dropdown-item {
      display: flex;
      align-items: center;
      gap: var(--space-3);
      padding: var(--space-3) var(--space-4);
      color: var(--gray-700);
      text-decoration: none;
      border-radius: var(--radius-md);
      transition: all var(--transition-fast);
      width: 100%;
      background: none;
      border: none;
      cursor: pointer;
      font-size: var(--text-sm);
    }

    .dropdown-item:hover {
      background: var(--gray-50);
      color: var(--primary-color);
    }

    .logout-item {
      color: var(--error-color);
    }

    .logout-item:hover {
      background: var(--error-light);
    }

    .item-icon {
      font-size: var(--text-base);
    }

    /* Mobile Menu */
    .mobile-menu-toggle {
      display: none;
      padding: var(--space-2);
      cursor: pointer;
    }

    .hamburger-icon {
      font-size: var(--text-xl);
      color: var(--gray-700);
    }

    .mobile-menu {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100vh;
      background: var(--white);
      z-index: var(--z-modal);
      transform: translateX(-100%);
      transition: transform var(--transition-normal);
    }

    .mobile-menu.show {
      transform: translateX(0);
    }

    .mobile-menu-content {
      padding: var(--space-6);
      padding-top: 80px;
    }

    .mobile-search {
      margin-bottom: var(--space-6);
    }

    .mobile-nav-links {
      display: flex;
      flex-direction: column;
      gap: var(--space-2);
    }

    .mobile-nav-link {
      padding: var(--space-4);
      color: var(--gray-700);
      text-decoration: none;
      border-radius: var(--radius-lg);
      font-size: var(--text-lg);
      font-weight: var(--font-medium);
      transition: all var(--transition-fast);
    }

    .mobile-nav-link:hover {
      background: var(--gray-50);
      color: var(--primary-color);
    }

    .logout-link {
      background: none;
      border: none;
      text-align: left;
      color: var(--error-color);
    }

    /* Responsive Design */
    @media (max-width: 768px) {
      .top-bar {
        display: none;
      }

      .navbar-content {
        padding: var(--space-3) 0;
      }

      .navbar-search {
        display: none;
      }

      .navbar-nav {
        display: none;
      }

      .mobile-menu-toggle {
        display: block;
      }

      .action-text {
        display: none;
      }
    }

    @media (max-width: 480px) {
      .navbar-actions {
        gap: var(--space-2);
      }

      .action-link {
        padding: var(--space-1) var(--space-2);
      }
    }
  `]
})
export class NavbarComponent {
  searchQuery = signal('');
  showUserMenu = signal(false);
  showMobileMenu = signal(false);
  cartCount = signal(0);

  constructor(private authService: AuthService) {}

  isAuthenticated = computed(() => this.authService.isAuthenticated());
  isAdmin = computed(() => this.authService.isAdmin());
  
  getCurrentUser = computed(() => this.authService.currentUser());
  
  getCurrentUserName(): string {
    const user = this.getCurrentUser();
    return user ? `${user.firstName} ${user.lastName}` : '';
  }
  
  getCurrentUserEmail(): string {
    const user = this.getCurrentUser();
    return user ? user.email : '';
  }
  
  getUserInitials(): string {
    const user = this.getCurrentUser();
    if (!user) return 'U';
    return `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase();
  }

  onSearch(): void {
    if (this.searchQuery().trim()) {
      // Navigate to search results
      console.log('Searching for:', this.searchQuery());
    }
  }

  toggleUserMenu(): void {
    this.showUserMenu.update(show => !show);
  }

  toggleMobileMenu(): void {
    this.showMobileMenu.update(show => !show);
  }

  closeMobileMenu(): void {
    this.showMobileMenu.set(false);
  }

  logout(): void {
    this.authService.logout();
    this.showUserMenu.set(false);
  }
}
