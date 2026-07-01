import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { API_CONFIG } from '../config/api.config';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private readonly products: Product[] = [
    { id: 1, name: 'Computer', price: 1300, quantity: 10, selected: false },
    { id: 2, name: 'Printer', price: 300, quantity: 5, selected: true },
    { id: 3, name: 'Smartphone', price: 800, quantity: 15, selected: false }
  ];

  constructor(private readonly http: HttpClient) {}

  getAllProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(API_CONFIG.productsUrl);
  }

  deleteProduct(product: Product): Observable<void> {
    return this.http.delete<void>(`${API_CONFIG.productsUrl}/${product.id}`);
  }

  /** Données locales pour tester sans backend Spring. */
  getAllProductsLocal(): Product[] {
    return [...this.products];
  }

  deleteProductLocal(product: Product): void {
    const index = this.products.findIndex((item) => item.id === product.id);
    if (index >= 0) {
      this.products.splice(index, 1);
    }
  }
}
