import { Component } from '@angular/core';
import { Router,NavigationEnd, NavigationError, NavigationStart } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'ziksam';

  isShowHeader: boolean = true;
  isShowFooter: boolean = true;
  constructor(private router: Router) {
    this.checkRoutingState();
  }
  checkHeader() {
    const currentUrl = window.location.href;
    if (currentUrl.includes('splash-screen') || currentUrl.includes('search')) {
      this.isShowHeader = false;
      this.isShowFooter = false;
    }else if(currentUrl.includes('login')|| currentUrl.includes('register')){
      this.isShowHeader = true;
      this.isShowFooter = false;
    } else {
      this.isShowHeader = true;
      this.isShowFooter = true;
    }
  }
  checkRoutingState() {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationStart) {
        this.checkHeader();
      }
      if (event instanceof NavigationEnd) {
        this.checkHeader();
      }
      if (event instanceof NavigationError) {
        this.checkHeader();
      }
    })
  }
  

}
