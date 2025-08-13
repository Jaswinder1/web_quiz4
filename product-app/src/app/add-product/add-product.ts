import { Component } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { ProductService } from '../product.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-add-product',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-product.html',
})
export class AddProductComponent {
  productForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private router: Router
  ) {
    this.productForm = this.fb.group({
      name: ['', Validators.required],
      price: ['', [Validators.required, Validators.min(1)]],
      category: ['', Validators.required]  // matches API
    });
  }

  onSubmit() {
    if (this.productForm.valid) {
      const payload = {
        ...this.productForm.value,
        date: new Date().toISOString()  // API expects date
      };

      this.productService.addProduct(payload).subscribe({
        next: () => {
          alert('Product Added!');
          this.router.navigate(['/products']);
        },
        error: (err) => {
          console.error('Add product failed:', err);
          alert('Failed to add product. Server might be down.');
        }
      });
    }
  }
}
