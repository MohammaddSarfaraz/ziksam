import { Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { SlickCarouselComponent } from 'ngx-slick-carousel';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
  @ViewChild('bannerslick') bannerslick!: SlickCarouselComponent;
  @ViewChild('slickModal') slickModal!: SlickCarouselComponent;
  @ViewChild('medalslick') medalslick!: SlickCarouselComponent;

  constructor(private router: Router) { }
  goToClothesPage() {
    this.router.navigate(['/clothes']);
  }

  bannerConfig = {
    "slidesToShow": 1,
    "slidesToScroll": 1,
    dots: true,
    autoplay: true,
    autoplaySpeed: 4000,
  };
  
  medalConfig = {
    "slidesToShow": 6,
    autoplay: true,
    autoplaySpeed: 0,
    speed: 3000,
    cssEase: 'linear',
    infinite: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
          arrows: false
        }
      },
      {
        breakpoint: 992, // Apply settings on screens smaller than 992px
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          centerMode: false,
          dots: true,
          arrows: false
        }
      },
    ]
  };
  slideConfig = {
    "slidesToShow": 6,
    "slidesToScroll": 3,
    dots: true,
    autoplay: true,
    autoplaySpeed: 4000,
    responsive: [
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 3
        }
      }
    ]
  };

  previousBannerSlide() {
    this.bannerslick.slickPrev();
  }

  nextBannerSlide() {
    this.bannerslick.slickNext();
  }

  previousSlide() {
    this.slickModal.slickPrev();
  }

  nextSlide() {
    this.slickModal.slickNext();
  }

  previousMedalSlide() {
    this.medalslick.slickPrev();
  }

  nextMedalSlide() {
    this.medalslick.slickNext();
  }


  banner = [
    // {pic:'/assets/image/home-image/head-photo/image0.webp'},
    { pic: '/assets/image/home-image/head-photo/image1.webp' },
    { pic: '/assets/image/home-image/head-photo/image4.webp' },
    { pic: '/assets/image/home-image/head-photo/image5.webp' },
    { pic: '/assets/image/home-image/head-photo/image6.webp' },
    { pic: '/assets/image/home-image/head-photo/image3.webp' },
    { pic: '/assets/image/home-image/head-photo/image7.webp' }
  ]

  medal = [
    { photo: '/assets/image/home-image/medal-photo/shirt.jpg', text: 'Casual Shirt' },
    { photo: '/assets/image/home-image/medal-photo/formal-shirt.avif', text: 'Formal Shirt' },
    { photo: '/assets/image/home-image/medal-photo/t-shirt.avif', text: 'T-shirt' },
    { photo: '/assets/image/home-image/medal-photo/zeep-tshirt.avif', text: 'Zeep T-shirt' },
    { photo: '/assets/image/home-image/medal-photo/sweatshirt.avif', text: 'Sweatshirts' },
    { photo: '/assets/image/home-image/medal-photo/sweaters.avif', text: 'Sweaters' },
    { photo: '/assets/image/home-image/medal-photo/Joggers.avif', text: 'Joggers' },
    { photo: '/assets/image/home-image/medal-photo/formal-pants.avif', text: 'Formal Pants' },
    { photo: '/assets/image/home-image/medal-photo/shorts.avif', text: 'Shorts' },
    { photo: '/assets/image/home-image/medal-photo/track-pants.avif', text: 'Track Pants' },
    { photo: '/assets/image/home-image/medal-photo/jeans.webp', text: 'Jeans' },
    { photo: '/assets/image/home-image/medal-photo/sleep-wear.avif', text: 'Sleep Wear' },
    { photo: '/assets/image/home-image/medal-photo/denim-jackets.avif', text: 'Denim Jackets' },
    { photo: '/assets/image/home-image/medal-photo/kurta.webp', text: 'Kurta' },
    { photo: '/assets/image/home-image/medal-photo/half-pants.avif', text: 'Half Pants' },
    { photo: '/assets/image/home-image/medal-photo/vest-baniyan.avif', text: 'Baniyan' }
  ]

  brands = [
    // { photo: '/assets/image/home-image/brands-photo/pic1.webp'},
    // { photo: '/assets/image/home-image/brands-photo/pic2.webp'},
    // { photo: '/assets/image/home-image/brands-photo/pic3.webp'},
    { photo: '/assets/image/home-image/brands-photo/pic4.webp' },
    { photo: '/assets/image/home-image/brands-photo/pic5.webp' },
    { photo: '/assets/image/home-image/brands-photo/pic6.webp' },
    { photo: '/assets/image/home-image/brands-photo/pic7.webp' },
    { photo: '/assets/image/home-image/brands-photo/pic8.webp' },
    { photo: '/assets/image/home-image/brands-photo/pic9.webp' },
    { photo: '/assets/image/home-image/brands-photo/pic10.webp' },
    { photo: '/assets/image/home-image/brands-photo/pic11.webp' },
    { photo: '/assets/image/home-image/brands-photo/pic12.webp' }
  ]

  categories = [
    { images: '/assets/image/home-image/category-photo/shirts.webp' },
    { images: '/assets/image/home-image/category-photo/t-shirts.webp' },
    { images: '/assets/image/home-image/category-photo/jeans.webp' },
    { images: '/assets/image/home-image/category-photo/shorts.webp' },
    { images: '/assets/image/home-image/category-photo/sweatshirt.png' },
    { images: '/assets/image/home-image/category-photo/sweaters.png' },
  ]

  trending = [
    { photo: '/assets/image/home-image/trends/img1.webp' },
    { photo: '/assets/image/home-image/trends/img2.webp' },
    { photo: '/assets/image/home-image/trends/img3.webp' },
    { photo: '/assets/image/home-image/trends/img4.webp' },
    { photo: '/assets/image/home-image/trends/img5.webp' },
    { photo: '/assets/image/home-image/trends/img2.webp' },

  ]
}
