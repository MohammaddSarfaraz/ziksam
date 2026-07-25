import { Component, OnInit, ViewChild } from '@angular/core';
import { SlickCarouselComponent } from 'ngx-slick-carousel';
import { ApiResponse } from '../../request/ApiResponse';
import { PostmethodService } from '../../services/postmethod/postmethod.service';
import { Clothes } from '../../models/Clothes';
import { Router } from '@angular/router';
import { Modal, Offcanvas } from 'bootstrap';

@Component({
  selector: 'app-clothes-list',
  templateUrl: './clothes-list.component.html',
  styleUrl: './clothes-list.component.scss'
})
export class ClothesListComponent implements OnInit {
  // private offCanvas: Offcanvas;
  // clothesList: Array<Clothes> = new Array();
  // clothess: Clothes[] = [];
  // ngOnInit(): void {
  //   this.getClothes();
  // }
  // @ViewChild('bannerslick') bannerslick!: SlickCarouselComponent;

  // bannerConfig = {
  //   "slidesToShow": 1,
  //   "slidesToScroll": 1,
  //   dots: true,
  //   arrows: false,
  //   autoplay: true,
  //   autoplaySpeed: 2000,
  //   speed: 500
  // };

  // previousBannerSlide() {
  //   this.bannerslick.slickPrev();
  // }

  // nextBannerSlide() {
  //   this.bannerslick.slickNext();
  // }
  constructor(private postMethod: PostmethodService, private router: Router) { }

  goToProductDetailsPage() {
    console.log('ho rha h');
    this.router.navigateByUrl('product-details');
    
  }

  // url: string = 'assets/json/data/clothes.json';
  // async getClothes() {
  //   const apiResponse: ApiResponse = await this.postMethod.localApiCalls(this.url);
  //   if (apiResponse.status === 0) {
  //     this.clothesList = apiResponse.data;
  //   }
  //   console.log("api ::: " + JSON.stringify(apiResponse));
  // }

  // openCanvas(canvasName: string) {
  //   const element = document.getElementById(canvasName);
  //   this.offCanvas = new Offcanvas(element);
  //   if (!!element) {
  //     this.offCanvas.show();
  //   }
  // }
  // clothes = [
  //   { photo: '/assets/image/home-image/medal-photo/shirt.jpg', rating: '3.7', veiw: ' | 1.7k', brands: 'The Indian Garage Co', quality: 'Men Slim Fit Casual Shirt', offerCost: 'Rs.643', cost: 'Rs.1649', percent: '(61% OFF)', size: 'Sizes: M' },
  //   { photo: '/assets/image/home-image/medal-photo/denim-jackets.avif', rating: '4.3', veiw: ' | 1.2k', brands: 'Roadster', quality: 'Solid Denim Jacket', offerCost: 'Rs.1239', cost: 'Rs.1999', percent: '(38% OFF)', size: 'Sizes: XXL' },
  //   { photo: '/assets/image/home-image/medal-photo/formal-pants.avif', rating: '4.1', veiw: ' | 7.6k', brands: 'Raymond', quality: 'Men Slim Fit Pants', offerCost: 'Rs.1799', cost: 'Rs.1499', percent: '(74% OFF)', size: 'Sizes: S' },
  //   { photo: '/assets/image/home-image/medal-photo/kurta.webp', rating: '4.3', veiw: ' | 108', brands: 'BULLMER', quality: 'Printed Cotton T-shirt', offerCost: 'Rs.389', cost: 'Rs.1499', percent: '(74% OFF)', size: 'Sizes: L' },
  //   { photo: '/assets/image/home-image/medal-photo/shirt.jpg', rating: '3.7', veiw: ' | 1.7k', brands: 'The Indian Garage Co', quality: 'Men Slim Fit Casual Shirt', offerCost: 'Rs.643', cost: 'Rs.1649', percent: '(61% OFF)', size: 'Sizes: M' },
  //   { photo: '/assets/image/home-image/medal-photo/denim-jackets.avif', rating: '4.3', veiw: ' | 1.2k', brands: 'Roadster', quality: 'Solid Denim Jacket', offerCost: 'Rs.1239', cost: 'Rs.1999', percent: '(38% OFF)', size: 'Sizes: XXL' },
  //   { photo: '/assets/image/home-image/medal-photo/formal-pants.avif', rating: '4.1', veiw: ' | 7.6k', brands: 'Raymond', quality: 'Men Slim Fit Pants', offerCost: 'Rs.1799', cost: 'Rs.1499', percent: '(74% OFF)', size: 'Sizes: S' },
  //   { photo: '/assets/image/home-image/medal-photo/formal-pants.avif', rating: '4.1', veiw: ' | 7.6k', brands: 'Raymond', quality: 'Men Slim Fit Pants', offerCost: 'Rs.1799', cost: 'Rs.1499', percent: '(74% OFF)', size: 'Sizes: S' },

  // ]


  iShowSearchBar: boolean = false;
  isShowData: boolean = true;
  searchClicked() {
    this.iShowSearchBar = true;
    this.isShowData = false;
  }
  closeClicked() {
    this.iShowSearchBar = false;
    this.isShowData = true;
  }

  // // banner=[
  // //   {pic:'/assets/image/home-image/head-photo/image1.webp'},
  // //   // {pic:'/assets/image/home-image/head-photo/image2.webp'},
  // //   // {pic:'/assets/image/home-image/head-photo/image3.webp'},
  // //   // {pic:'/assets/image/home-image/head-photo/image4.webp'},
  // //   {pic:'/assets/image/home-image/head-photo/image5.webp'},
  // //   {pic:'/assets/image/home-image/head-photo/image6.webp'},
  // //   // {pic:'/assets/image/home-image/head-photo/image7.webp'}
  // // ]

  // canvas = [
  //   { img: '/assets/image/clothes-list/canvas-img/img1.webp', brand: 'Stormborn', text: 'Printed Cotton T-Shirt', offerCost: 'Rs.499', cost: 'Rs.999', percent: '(50% OFF)' },
  //   { img: '/assets/image/clothes-list/canvas-img/img2.webp', brand: 'Stormborn', text: 'Printed Cotton T-Shirt', offerCost: 'Rs.499', cost: 'Rs.999', percent: '(50% OFF)' },
  //   { img: '/assets/image/clothes-list/canvas-img/img3.webp', brand: 'Stormborn', text: 'Printed Cotton T-Shirt', offerCost: 'Rs.499', cost: 'Rs.999', percent: '(50% OFF)' },
  // ]

  activeSection: string = '';

  toggleSection(section: string) {
    this.activeSection = (this.activeSection === section) ? '' : section;
  }

  Bundles = [
    { name: 'Bundles' },
    { name: 'Single Styles' }
  ]

  Countries = [
    { name: 'All Countries' },
    { name: 'India' }
  ]

  Sizes = [
    { size: '3XS' },
    { size: 'XXS' },
    { size: 'XS' },
    { size: 'XS/S' },
    { size: 'S' },
    { size: 'S/M' },
    { size: 'M' },
    { size: 'M/L' },
    { size: 'L' },
    { size: 'L/XL' },
    { size: 'XL' },
    { size: 'XL/XXL' },
    { size: 'XXL' },
    { size: '3XL' },
    { size: '4XL' },
    { size: '5XL' },
    { size: '6XL' },
    { size: '7XL' },
    { size: '8XL' },
    { size: '9XL' },
    { size: '10XL' },
    { size: '11XL' },
    { size: 'Onesize' },

  ]

  carouselSettings = {
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false, // Set autoplay to false initially
    autoplaySpeed: 2000,
    arrows: false,
    pauseOnHover: false,
    dots: true,
  };

  productBase = [
    {
      brand: 'Stormborn',
      product: 'Oversize Pure Cotton T-Shirt',
      price: 'Rs. 549',
      strike: 'Rs. 999',
      discount: '(45% off)',
      wishbtn: 'WISHLIST',
      size: 'Sizes: S',
      rate: '4.3',
      view: '4.5m',
      images: [
        'assets/images/menstshirts/1.webp',
        'assets/images/menstshirts/001.avif',
        'assets/images/menstshirts/0001.avif',
        'assets/images/menstshirts/00001.avif',
        'assets/images/menstshirts/000001.avif',
        'assets/images/menstshirts/0000001.avif'
      ]
    },
    {
      brand: 'BULLMER',
      product: 'Oversize Cotton T-Shirt',
      price: 'Rs. 389',
      strike: 'Rs. 1499',
      discount: '(75% off)',
      wishbtn: 'WISHLIST',
      size: 'Sizes: M',
      rate: '4.3',
      view: '4.5k',
      images: [
        'assets/images/menstshirts/02.avif',
        'assets/images/menstshirts/002avif',
        'assets/images/menstshirts/0002avif',
        'assets/images/menstshirts/00002avif',
        'assets/images/menstshirts/000002avif'
      ]
    },
    {
      brand: 'ROADSTER',
      product: 'Solid Round Neck T-Shirt',
      price: 'Rs. 339',
      strike: 'Rs. 849',
      discount: '(60% off)',
      wishbtn: 'WISHLIST',
      size: 'Sizes: L',
      rate: '4.3',
      view: '4.5L',
      images: [
        'assets/images/menstshirts/03.avif',
        'assets/images/menstshirts/003.avif',
        'assets/images/menstshirts/0003.webp',
        'assets/images/menstshirts/00003.webp',
        'assets/images/menstshirts/000003.avif'
      ]
    },
    {
      brand: 'FBAR',
      product: 'Printed Slim Fit T-Shirt',
      price: 'Rs. 552',
      strike: 'Rs. 789',
      discount: '(30% off)',
      wishbtn: 'WISHLIST',
      size: 'Sizes: XL',
      rate: '1.3',
      view: '2.2K',
      images: [
        'assets/images/menstshirts/04.avif',
        'assets/images/menstshirts/004.avif',
        'assets/images/menstshirts/0004.avif',
        'assets/images/menstshirts/00004.avif',
        'assets/images/menstshirts/000004.avif',
        'assets/images/menstshirts/0000004.avif',
        'assets/images/menstshirts/00000004.avif',
      ]
    },
  ]
  // @ViewChild('slickModal') slickModal: SlickCarouselComponent | undefined;
  // @ViewChild('carouselContainer') carouselContainer: ElementRef | undefined;
  // autoplayPaused = false; // Flag to determine if autoplay is paused
  // constructor() { }
  // @HostListener('mouseenter') onMouseEnter(): void {
  //   if (this.slickModal && !this.autoplayPaused) {
  //     console.log("Andar hu bhai")
  //     this.slickModal.slickPlay();
  //     this.autoplayPaused = true;
  //   }
  // }
  // @HostListener('mouseleave') onMouseLeave(): void {
  //   if (this.slickModal && this.autoplayPaused) {
  //     console.log("Bahar hu bhai")
  //     this.slickModal.slickPause();
  //     this.autoplayPaused = false;
  //   }
  // }

  color = [
    { bg: '#000', color: 'Black', qntty: '(1234)' },
    { bg: 'blue', color: 'Blue', qntty: '(1234)' },
    { bg: '#fff', color: 'White', qntty: '(1234)' },
    { bg: 'navy', color: 'Navy Blue', qntty: '(1234)' },
    { bg: 'green', color: 'Gray', qntty: '(1234)' },
    { bg: 'gray', color: 'Red', qntty: '(1234)' },
    { bg: 'red', color: 'pink', qntty: '(1234)' },
    { bg: 'pink', color: 'pink', qntty: '(1234)' }
  ]

  discount = [
    { precent: '10% and above' },
    { precent: '20% and above' },
    { precent: '30% and above' },
    { precent: '40% and above' },
    { precent: '50% and above' },
    { precent: '60% and above' },
    { precent: '70% and above' },
    { precent: '80% and above' },
    { precent: '90% and above' },
  ]

  price = [
    { rupees: 'Rs 149 to Rs 9112', qntty: '(1234)' },
    { rupees: 'Rs 9112 to Rs 18075', qntty: '(1234)' },
    { rupees: 'Rs 18075 to Rs 27038', qntty: '(1234)' },
    { rupees: 'Rs 27038 to Rs 36001', qntty: '(1234)' },
  ]


  brand = [
    { name: 'Roadster', qntty: '(1234)' },
    { name: 'Friskers', qntty: '(1234)' },
    { name: 'HRX by Hrithik Roshan', qntty: '(1234)' },
    { name: 'Wrogn', qntty: '(1234)' },
    { name: 'Tommy Hilfiger', qntty: '(1234)' },
    { name: 'HERE&NOW', qntty: '(1234)' },
    { name: 'U.S. Polo Assn.', qntty: '(1234)' },
    { name: 'COLOR CAPITAL', qntty: '(1234)' },
  ]

  category = [
    { name: 'Tshirts', qntty: '(1234)' },
    { name: 'Shirts', qntty: '(1234)' },
    { name: 'Kurtas', qntty: '(1234)' },
    { name: 'Sweatshirts', qntty: '(1234)' },
    { name: 'Jackets', qntty: '(1234)' },
    { name: 'Sweaters', qntty: '(1234)' },
    { name: 'Blazers', qntty: '(1234)' },
  ]

  private sidebar: Offcanvas;

  viewSimilarProduct() {
    const element = document.getElementById('offcanvasScrolling');
    this.sidebar = new Offcanvas(element);
    this.sidebar.show();
  }
  closeSimilarProduct() {
    this.sidebar.hide();
  }


  ngOnInit() {

  }


  similarProduct = [
    { img: 'assets/images/menstshirts/similarproducts/1.webp', brand: 'Elibolz', name: 'Cotton Oversized Tshirt', strike: 'Rs. 489', price: 'Rs. 799', discount: 'Rs(310)' },
    { img: 'assets/images/menstshirts/similarproducts/2.webp', brand: 'Elibolz', name: 'Cotton Oversized Tshirt', strike: 'Rs. 489', price: 'Rs. 799', discount: 'Rs(310)' },
    { img: 'assets/images/menstshirts/similarproducts/3.webp', brand: 'Elibolz', name: 'Cotton Oversized Tshirt', strike: 'Rs. 489', price: 'Rs. 799', discount: 'Rs(310)' },
    { img: 'assets/images/menstshirts/similarproducts/4.webp', brand: 'Elibolz', name: 'Cotton Oversized Tshirt', strike: 'Rs. 489', price: 'Rs. 799', discount: 'Rs(310)' },
    { img: 'assets/images/menstshirts/similarproducts/5.webp', brand: 'Elibolz', name: 'Cotton Oversized Tshirt', strike: 'Rs. 489', price: 'Rs. 799', discount: 'Rs(310)' },
    { img: 'assets/images/menstshirts/similarproducts/6.webp', brand: 'Elibolz', name: 'Cotton Oversized Tshirt', strike: 'Rs. 489', price: 'Rs. 799', discount: 'Rs(310)' },
    { img: 'assets/images/menstshirts/similarproducts/7.webp', brand: 'Elibolz', name: 'Cotton Oversized Tshirt', strike: 'Rs. 489', price: 'Rs. 799', discount: 'Rs(310)' },
    { img: 'assets/images/menstshirts/similarproducts/8.webp', brand: 'Elibolz', name: 'Cotton Oversized Tshirt', strike: 'Rs. 489', price: 'Rs. 799', discount: 'Rs(310)' },
  ]
}
