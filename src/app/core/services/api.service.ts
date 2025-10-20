import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, BehaviorSubject } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { environment } from 'src/environments/environments';
import { User, UserRole } from '../../interfaces/user.interface';
import { Product } from '../../interfaces/user.interface';

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

export interface LoginResponse {
  user: User;
  token: string;
  expiresIn: number;
}

export interface RegisterResponse {
  user: User;
  token: string;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private readonly baseUrl = environment.apiBaseUrl;
  private readonly endpoints = environment.endpoints;
  
  // Loading state management
  private loadingSubject = new BehaviorSubject<boolean>(false);
  public loading$ = this.loadingSubject.asObservable();

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('ecommerce_token');
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': token ? `Bearer ${token}` : ''
    });
  }

  private handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'An error occurred';
    
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = error.error.message;
    } else {
      // Server-side error
      errorMessage = error.error?.message || error.message || `Error Code: ${error.status}`;
    }
    
    console.error('API Error:', errorMessage);
    return throwError(() => new Error(errorMessage));
  }

  private setLoading(loading: boolean): void {
    this.loadingSubject.next(loading);
  }

  // Authentication API calls
  login(email: string, password: string): Observable<ApiResponse<LoginResponse>> {
    this.setLoading(true);
    return this.http.post<ApiResponse<LoginResponse>>(
      `${this.baseUrl}${this.endpoints.auth.login}`,
      { email, password }
    ).pipe(
      tap(() => this.setLoading(false)),
      catchError(this.handleError)
    );
  }

  register(userData: {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone?: string;
  }): Observable<ApiResponse<RegisterResponse>> {
    this.setLoading(true);
    return this.http.post<ApiResponse<RegisterResponse>>(
      `${this.baseUrl}${this.endpoints.auth.register}`,
      userData
    ).pipe(
      tap(() => this.setLoading(false)),
      catchError(this.handleError)
    );
  }

  logout(): Observable<ApiResponse<any>> {
    return this.http.post<ApiResponse<any>>(
      `${this.baseUrl}${this.endpoints.auth.logout}`,
      {},
      { headers: this.getHeaders() }
    ).pipe(
      catchError(this.handleError)
    );
  }

  getProfile(): Observable<ApiResponse<User>> {
    return this.http.get<ApiResponse<User>>(
      `${this.baseUrl}${this.endpoints.auth.profile}`,
      { headers: this.getHeaders() }
    ).pipe(
      catchError(this.handleError)
    );
  }

  // Products API calls
  getProducts(): Observable<ApiResponse<Product[]>> {
    this.setLoading(true);
    return this.http.get<ApiResponse<Product[]>>(
      `${this.baseUrl}${this.endpoints.products.list}`,
      { headers: this.getHeaders() }
    ).pipe(
      tap(() => this.setLoading(false)),
      catchError(this.handleError)
    );
  }

  getProduct(id: string): Observable<ApiResponse<Product>> {
    return this.http.get<ApiResponse<Product>>(
      `${this.baseUrl}${this.endpoints.products.list}/${id}`,
      { headers: this.getHeaders() }
    ).pipe(
      catchError(this.handleError)
    );
  }

  createProduct(product: Omit<Product, 'id'>): Observable<ApiResponse<Product>> {
    this.setLoading(true);
    return this.http.post<ApiResponse<Product>>(
      `${this.baseUrl}${this.endpoints.products.create}`,
      product,
      { headers: this.getHeaders() }
    ).pipe(
      tap(() => this.setLoading(false)),
      catchError(this.handleError)
    );
  }

  updateProduct(id: string, product: Partial<Product>): Observable<ApiResponse<Product>> {
    this.setLoading(true);
    return this.http.put<ApiResponse<Product>>(
      `${this.baseUrl}${this.endpoints.products.update}/${id}`,
      product,
      { headers: this.getHeaders() }
    ).pipe(
      tap(() => this.setLoading(false)),
      catchError(this.handleError)
    );
  }

  deleteProduct(id: string): Observable<ApiResponse<any>> {
    this.setLoading(true);
    return this.http.delete<ApiResponse<any>>(
      `${this.baseUrl}${this.endpoints.products.delete}/${id}`,
      { headers: this.getHeaders() }
    ).pipe(
      tap(() => this.setLoading(false)),
      catchError(this.handleError)
    );
  }

  searchProducts(query: string): Observable<ApiResponse<Product[]>> {
    return this.http.get<ApiResponse<Product[]>>(
      `${this.baseUrl}${this.endpoints.products.search}?q=${encodeURIComponent(query)}`,
      { headers: this.getHeaders() }
    ).pipe(
      catchError(this.handleError)
    );
  }

  // Users API calls (Admin only)
  getUsers(): Observable<ApiResponse<User[]>> {
    return this.http.get<ApiResponse<User[]>>(
      `${this.baseUrl}${this.endpoints.users.list}`,
      { headers: this.getHeaders() }
    ).pipe(
      catchError(this.handleError)
    );
  }

  createUser(user: Omit<User, 'id' | 'createdAt' | 'updatedAt'>): Observable<ApiResponse<User>> {
    return this.http.post<ApiResponse<User>>(
      `${this.baseUrl}${this.endpoints.users.create}`,
      user,
      { headers: this.getHeaders() }
    ).pipe(
      catchError(this.handleError)
    );
  }

  updateUser(id: string, user: Partial<User>): Observable<ApiResponse<User>> {
    return this.http.put<ApiResponse<User>>(
      `${this.baseUrl}${this.endpoints.users.update}/${id}`,
      user,
      { headers: this.getHeaders() }
    ).pipe(
      catchError(this.handleError)
    );
  }

  deleteUser(id: string): Observable<ApiResponse<any>> {
    return this.http.delete<ApiResponse<any>>(
      `${this.baseUrl}${this.endpoints.users.delete}/${id}`,
      { headers: this.getHeaders() }
    ).pipe(
      catchError(this.handleError)
    );
  }

  // Utility methods
  isAuthenticated(): boolean {
    const token = localStorage.getItem('ecommerce_token');
    return !!token;
  }

  getToken(): string | null {
    return localStorage.getItem('ecommerce_token');
  }

  setToken(token: string): void {
    localStorage.setItem('ecommerce_token', token);
  }

  removeToken(): void {
    localStorage.removeItem('ecommerce_token');
  }
}
