import { DecimalPipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';

import { Product } from '../models/product';
import { ProductService } from '../services/product.service';

@Component({
  selector: 'app-products',
  imports: [DecimalPipe],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})
export class ProductsComponent implements OnInit {
  products?: Product[];

  constructor(private readonly productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getAllProducts().subscribe({
      next: (data) => {
        this.products = data;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des produits', error);
      }
    });
  }

  handleDelete(product: Product): void {
    const confirmed = confirm(`Supprimer le produit « ${product.name} » ?`);
    if (!confirmed) {
      return;
    }

    this.productService.deleteProduct(product).subscribe({
      next: () => {
        this.loadProducts();
      },
      error: (error) => {
        console.error('Erreur lors de la suppression', error);
      }
    });
  }
}
