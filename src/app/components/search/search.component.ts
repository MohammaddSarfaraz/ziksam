import { Component, ElementRef, ViewChild } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-search',
  templateUrl: './search.component.html',
  styleUrl: './search.component.scss'
})
export class SearchComponent {
  filteredWinter: any[] = [];
  filteredArticles: any[] = [];
  filteredBrands: any[] = [];
  searchTerm: string = '';
  hideWinterCollection: boolean = false;
  hideSearchedArticles: boolean = false;
  hideSearchedBrand: boolean = false;
  noItemsFoundMessage: string = 'No items found. Would you like to refine your search?';

  @ViewChild('searchInput') searchInput!: ElementRef;

  onBack() {
    this.router.navigateByUrl("home")
  }

  constructor(private router: Router) {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      if (event.url === '/search') {
        setTimeout(() => {
          if (this.searchInput) {
            this.searchInput.nativeElement.focus();
          }
        }, 300);
      }
    });
  }


  ngOnInit() {
    this.filteredWinter = [...this.winter];
    this.filteredArticles = [...this.articles];
    this.filteredBrands = [...this.brand];
  }

  filterItems() {
    this.hideWinterCollection = this.filteredWinter.length === 0 && this.searchTerm.trim() !== '';
    this.filteredWinter = this.filterByTerm(this.winter, 'price');

    this.hideSearchedArticles = this.filteredArticles.length === 0 && this.searchTerm.trim() !== '';
    this.filteredArticles = this.filterByTerm(this.articles, 'name');

    this.hideSearchedBrand = this.filteredBrands.length === 0 && this.searchTerm.trim() !== '';
    this.filteredBrands = this.filterByTerm(this.brand, 'img');
  }

  private filterByTerm(data: any[], key: string): any[] {
    return data.filter(item =>
      item[key].toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }


  winter = [
    { img: 'assets/winter/1.jpg', price: 'STARTING ₹ 349' },
    { img: 'assets/winter/2.jpg', price: 'STARTING ₹ 349' },
    { img: 'assets/winter/3.webp', price: 'STARTING ₹ 349' },
    { img: 'assets/winter/4.webp', price: 'STARTING ₹ 349' },
    { img: 'assets/winter/5.avif', price: 'STARTING ₹ 349' },
    { img: 'assets/winter/6.avif', price: 'STARTING ₹ 349' },
    { img: 'assets/winter/7.jpg', price: 'STARTING ₹ 349' },
    { img: 'assets/winter/8.webp', price: 'STARTING ₹ 349' }
  ]

  articles = [
    { img: 'assets/articles/1.webp', name: 'Sweater' },
    { img: 'assets/articles/2.webp', name: 'Shirt' },
    { img: 'assets/articles/3.jpeg', name: 'Jeans' },
    { img: 'assets/articles/4.avif', name: 'Suit' },
    { img: 'assets/articles/5.jpg', name: 'Singlet' },
    { img: 'assets/articles/6.jpeg', name: 'Kurta' },
    { img: 'assets/articles/7.avif', name: 'Sherwani' },
    { img: 'assets/articles/8.avif', name: 'Jacket' },
    { img: 'assets/articles/9.avif', name: 'Sleeveless Shirt' },
    { img: 'assets/articles/10.webp', name: 'Polo Shirt' },
    { img: 'assets/articles/11.webp', name: 'hawaiian Shirt' },
    { img: 'assets/articles/12.jpg', name: 'cardigan' },
  ]

  brand = [
    { img: 'assets/Brand/1.png' },
    { img: 'assets/Brand/2.png' },
    { img: 'assets/Brand/3.jpg' },
    { img: 'assets/Brand/4.png' },
    { img: 'assets/Brand/5.png' },
    { img: 'assets/Brand/6.jpg' },
    { img: 'assets/Brand/7.png' }
  ]
}
