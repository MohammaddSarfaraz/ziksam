import { Component, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { SlickCarouselComponent } from 'ngx-slick-carousel';

@Component({
  selector: 'app-kids',
  templateUrl: './kids.component.html',
  styleUrl: './kids.component.scss'
})
export class KidsComponent {
  @ViewChild('bannerslick') bannerslick!: SlickCarouselComponent;

  constructor(private router: Router) { }

  bannerConfig = {
    "slidesToShow": 1,
    "slidesToScroll": 1,
    dots: true,
    autoplay: true,
    autoplaySpeed: 4000,
  };

  previousBannerSlide() {
    this.bannerslick.slickPrev();
  }

  nextBannerSlide() {
    this.bannerslick.slickNext();
  }

  banner = [
    { pic: '/assets/kids/image/banner1.webp' },
    { pic: '/assets/kids/image/banner2.webp' },
    { pic: '/assets/kids/image/banner3.webp' },
    { pic: '/assets/kids/image/banner4.webp' },
    { pic: '/assets/kids/image/banner5.webp' },
  ]
  brand = [
    { photo: '/assets/kids/image/brand1.webp' },
    { photo: '/assets/kids/image/brand2.webp' },
    { photo: '/assets/kids/image/brand3.webp' },
    { photo: '/assets/kids/image/brand4.webp' },
    { photo: '/assets/kids/image/brand5.webp' },
    { photo: '/assets/kids/image/brand6.webp' },
    { photo: '/assets/kids/image/brand7.webp' },
    { photo: '/assets/kids/image/brand8.webp' },
    { photo: '/assets/kids/image/brand9.webp' }
  ]
  picks = [
    { photo: '/assets/kids/image/top-picks1.webp' },
    { photo: '/assets/kids/image/top-picks2.webp' },
    { photo: '/assets/kids/image/top-picks3.webp' },
    { photo: '/assets/kids/image/top-picks4.webp' },
    { photo: '/assets/kids/image/top-picks5.webp' },
    { photo: '/assets/kids/image/top-picks6.webp' },
    { photo: '/assets/kids/image/top-picks7.webp' },
    { photo: '/assets/kids/image/top-picks8.webp' },
    { photo: '/assets/kids/image/top-picks9.webp' },
    { photo: '/assets/kids/image/top-picks10.webp' },
    { photo: '/assets/kids/image/top-picks11.webp' }
  ]
  iconic = [
    { photo: '/assets/kids/image/iconic-brand1.webp' },
    { photo: '/assets/kids/image/iconic-brand2.webp' },
    { photo: '/assets/kids/image/iconic-brand3.webp' },
    { photo: '/assets/kids/image/iconic-brand4.webp' },
    { photo: '/assets/kids/image/iconic-brand5.webp' }
  ]
  fashion = [
    { photo: '/assets/kids/image/fashion1.webp' },
    { photo: '/assets/kids/image/fashion2.webp' },
    { photo: '/assets/kids/image/fashion3.webp' },
    { photo: '/assets/kids/image/fashion4.webp' },
    { photo: '/assets/kids/image/fashion5.webp' },
    { photo: '/assets/kids/image/fashion6.webp' },
    { photo: '/assets/kids/image/fashion7.webp' },
    { photo: '/assets/kids/image/fashion8.webp' },
    { photo: '/assets/kids/image/fashion9.webp' },
    { photo: '/assets/kids/image/fashion10.webp' },
  ]
  more=[
    {photo:'/assets/kids/image/explore1.webp'},
    {photo:'/assets/kids/image/explore2.webp'},
    {photo:'/assets/kids/image/explore3.webp'},
    {photo:'/assets/kids/image/explore4.webp'},
    {photo:'/assets/kids/image/explore5.webp'},
    {photo:'/assets/kids/image/explore6.webp'},
  ]
  shop=[
    {photo:'/assets/kids/image/shop-more1.webp'},
    {photo:'/assets/kids/image/shop-more2.webp'},
    {photo:'/assets/kids/image/shop-more3.webp'},
    {photo:'/assets/kids/image/shop-more4.webp'},
    {photo:'/assets/kids/image/shop-more5.webp'},
  ]
}


