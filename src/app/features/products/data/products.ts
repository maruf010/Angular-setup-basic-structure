import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environments';
import { Product } from 'src/app/interfaces/product.interface';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
  private readonly apiUrl = environment.apiBaseUrl;
  private readonly assetsUrl = environment.assetsUrl;

  constructor(private http: HttpClient) {}

  /**
   * Get all products from the API
   * For now, using assets/products.json for development
   */
  getAll(): Observable<Product[]> {
    // In development, we'll use assets/products.json
    // In production, this would be: `${this.apiUrl}/products`
    return this.http.get<Product[]>(`${this.assetsUrl}/products.json`);
  }

  /**
   * Get a single product by ID
   */
  getById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/products/${id}`);
  }

  /**
   * Create a new product
   */
  create(product: Omit<Product, 'id'>): Observable<Product> {
    return this.http.post<Product>(`${this.apiUrl}/products`, product);
  }

  /**
   * Update an existing product
   */
  update(id: number, product: Partial<Product>): Observable<Product> {
    return this.http.put<Product>(`${this.apiUrl}/products/${id}`, product);
  }

  /**
   * Delete a product
   */
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/products/${id}`);
  }

  /**
   * Search products by name
   */
  search(query: string): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/products/search?q=${query}`);
  }

  /**
   * Get products by category
   */
  getByCategory(category: string): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}/products/category/${category}`);
  }
}
