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

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.productService.getProducts().subscribe(data => {
      this.products = data;
      console.log('Products loaded:', data);
    });
  }
}
