import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService, Product } from '../product.service';
import { ProductDetailComponent } from '../product-detail/product-detail';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, ProductDetailComponent],
  templateUrl: './products.html',
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  errorMsg = '';

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.productService.getProducts().subscribe({
      next: (data: any) => {
        console.log('RAW API RESPONSE:', data);

        if (data && Array.isArray(data.payload)) {
          this.products = data.payload;
        } else {
          this.products = [];
          this.errorMsg = 'Unexpected API response format';
        }
      },
      error: (err) => {
        console.error('Error loading products', err);
        this.errorMsg = 'Error loading products';
        this.products = [];
      }
    });
  }
}
