import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-details',
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss'
})
export class ProductDetailsComponent {

  constructor(private router: Router) { }
  goToLoginPage() {
    this.router.navigate(['/login']);
  }

  clothes = [
    { img: 'assets/image/product-image/1.webp' },
    { img: 'assets/image/product-image/2.webp' },
    { img: 'assets/image/product-image/3.webp' },
    { img: 'assets/image/product-image/4.webp' },
    { img: 'assets/image/product-image/5.webp' },
  ]
}
