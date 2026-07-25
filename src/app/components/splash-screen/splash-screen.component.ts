import { Component, ElementRef, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import gsap from 'gsap';
  
@Component({
  selector: 'app-splash-screen',
  templateUrl: './splash-screen.component.html',
  styleUrl: './splash-screen.component.scss'
})
export class SplashScreenComponent implements OnInit {

  ngOnInit(): void {
    setTimeout(() => {
      this.router.navigateByUrl('home');
    }, 4000)
  }
  constructor(private router: Router, private elementRef: ElementRef) {

  }
  ngAfterViewInit() {
    const text = this.elementRef.nativeElement.querySelector('#logo');
    const letters = text.textContent.split('');

    text.textContent = '';

    const tl = gsap.timeline();

    letters.forEach((letter: string, index: number) => { 
      const h5 = document.createElement('h5');
      h5.textContent = letter;
      h5.style.display = 'inline-block';
      h5.style.opacity = '0';
      h5.style.fontSize='80px';
      h5.style.fontWeight='600';
      h5.style.color='black'
      text.appendChild(h5);

      tl.to(h5, {
        opacity: 1,
        y: 10,
        ease: 'bounce.out',
        duration: 0.6,
      });

    });
  }
}
