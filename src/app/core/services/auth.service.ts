import { Injectable, signal } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { User, UserRole } from '../../interfaces/user.interface';
import { ApiService, LoginResponse, RegisterResponse } from './api.service';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  role: UserRole | null;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly STORAGE_KEY = 'ecommerce_user';

  // Signals for reactive state management
  private _currentUser = signal<User | null>(null);
  private _isAuthenticated = signal<boolean>(false);
  private _userRole = signal<UserRole | null>(null);

  // BehaviorSubjects for components that need observables
  private authStateSubject = new BehaviorSubject<AuthState>({
    user: null,
    isAuthenticated: false,
    role: null
  });

  constructor(private apiService: ApiService) {
    this.initializeAuth();
  }

  // Signals (Angular 17+ reactive primitives)
  get currentUser() { return this._currentUser.asReadonly(); }
  get isAuthenticated() { return this._isAuthenticated.asReadonly(); }
  get userRole() { return this._userRole.asReadonly(); }

  // Observable for components that prefer observables
  get authState$(): Observable<AuthState> {
    return this.authStateSubject.asObservable();
  }

  private initializeAuth(): void {
    const storedUser = localStorage.getItem(this.STORAGE_KEY);
    const token = this.apiService.getToken();

    if (storedUser && token) {
      try {
        const user: User = JSON.parse(storedUser);
        this.setAuthState(user, token);
        
        // Verify token with backend
        this.apiService.getProfile().subscribe({
          next: (response) => {
            if (response.success && response.data) {
              this.setAuthState(response.data, token);
            } else {
              this.clearAuth();
            }
          },
          error: () => {
            this.clearAuth();
          }
        });
      } catch (error) {
        console.error('Error parsing stored user:', error);
        this.clearAuth();
      }
    }
  }

  private setAuthState(user: User, token: string): void {
    this._currentUser.set(user);
    this._isAuthenticated.set(true);
    this._userRole.set(user.role);

    this.authStateSubject.next({
      user,
      isAuthenticated: true,
      role: user.role
    });

    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(user));
    this.apiService.setToken(token);
  }

  private clearAuth(): void {
    this._currentUser.set(null);
    this._isAuthenticated.set(false);
    this._userRole.set(null);

    this.authStateSubject.next({
      user: null,
      isAuthenticated: false,
      role: null
    });

    localStorage.removeItem(this.STORAGE_KEY);
    this.apiService.removeToken();
  }

  login(credentials: LoginCredentials): Observable<{ success: boolean; message: string; user?: User }> {
    return new Observable(observer => {
      this.apiService.login(credentials.email, credentials.password).subscribe({
        next: (response) => {
          if (response.success && response.data) {
            const { user, token } = response.data;
            this.setAuthState(user, token);
            observer.next({ 
              success: true, 
              message: 'Login successful!', 
              user 
            });
          } else {
            observer.next({ 
              success: false, 
              message: response.message || 'Login failed' 
            });
          }
          observer.complete();
        },
        error: (error) => {
          observer.next({ 
            success: false, 
            message: error.message || 'Login failed. Please try again.' 
          });
          observer.complete();
        }
      });
    });
  }

  register(userData: RegisterData): Observable<{ success: boolean; message: string; user?: User }> {
    return new Observable(observer => {
      this.apiService.register(userData).subscribe({
        next: (response) => {
          if (response.success && response.data) {
            const { user, token } = response.data;
            this.setAuthState(user, token);
            observer.next({ 
              success: true, 
              message: 'Registration successful!', 
              user 
            });
          } else {
            observer.next({ 
              success: false, 
              message: response.message || 'Registration failed' 
            });
          }
          observer.complete();
        },
        error: (error) => {
          observer.next({ 
            success: false, 
            message: error.message || 'Registration failed. Please try again.' 
          });
          observer.complete();
        }
      });
    });
  }

  logout(): void {
    this.apiService.logout().subscribe({
      next: () => {
        this.clearAuth();
      },
      error: () => {
        // Even if logout fails on server, clear local auth
        this.clearAuth();
      }
    });
  }

  isAdmin(): boolean {
    return this._userRole() === UserRole.ADMIN;
  }

  isCustomer(): boolean {
    return this._userRole() === UserRole.CUSTOMER;
  }

  hasRole(role: UserRole): boolean {
    return this._userRole() === role;
  }

  getToken(): string | null {
    return this.apiService.getToken();
  }

  // Fallback to mock data if API is not available
  loginWithMockData(credentials: LoginCredentials): Observable<{ success: boolean; message: string; user?: User }> {
    return new Observable(observer => {
      setTimeout(() => {
        // Mock users database
        const mockUsers: User[] = [
          {
            id: '1',
            email: 'admin@ecommerce.com',
            firstName: 'Admin',
            lastName: 'User',
            role: UserRole.ADMIN,
            isActive: true,
            createdAt: new Date(),
            updatedAt: new Date()
          },
          {
            id: '2',
            email: 'customer@ecommerce.com',
            firstName: 'John',
            lastName: 'Doe',
            phone: '+1234567890',
            role: UserRole.CUSTOMER,
            isActive: true,
            createdAt: new Date(),
            updatedAt: new Date()
          }
        ];

        const user = mockUsers.find(u => 
          u.email === credentials.email && 
          credentials.password === 'password123' // Mock password
        );

        if (user) {
          const token = this.generateToken();
          this.setAuthState(user, token);
          observer.next({ success: true, message: 'Login successful!', user });
        } else {
          observer.next({ success: false, message: 'Invalid email or password' });
        }
        observer.complete();
      }, 1000);
    });
  }

  private generateToken(): string {
    return Math.random().toString(36).substr(2) + Math.random().toString(36).substr(2);
  }
}
