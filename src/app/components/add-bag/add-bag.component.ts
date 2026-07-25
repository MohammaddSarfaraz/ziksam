import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-bag',
  templateUrl: './add-bag.component.html',
  styleUrl: './add-bag.component.scss'
})
export class AddBagComponent {
  constructor(private router: Router) { }
  goToLoginPage() {
    this.router.navigate(['/login']);
  }
}
