import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './product.html',
  styleUrls: ['./product.css']
})
export class Product {
  products: any[] = [];

  private http = inject(HttpClient);

  constructor() {
    this.getAllProducts();
  }

  getAllProducts() {
    this.http.get('https://fakestoreapi.com/products').subscribe((response: any) => {
      this.products = response;
    });
  }
}

