import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Offcanvas } from 'bootstrap';
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  private sidebar: Offcanvas;
  constructor(private router: Router) { }
  goToHomePage() {
    this.router.navigate(['/home']);
  }
  goToAddBagPage() {
    this.router.navigate(['/add-bag']);
  }
  goToMenPage() {
    this.router.navigate(['/men']);
  }
  goToWomenPage() {
    this.router.navigate(['/women']);
  }
  goToKidsPage() {
    this.router.navigate(['/kids']);
  }

  showContent: boolean = false;

  toggleContent() {
    this.showContent = !this.showContent;
  }
  navigateTo(pagename: string) {
    this.showContent = false;
    this.router.navigateByUrl(pagename);
  }

  openSidebar() {
    const element = document.getElementById("sidebar");
    this.sidebar = new Offcanvas(element);
    this.sidebar.show();
  }
  nevigateToSearch(){
    this.router.navigateByUrl('search');
  }
}
