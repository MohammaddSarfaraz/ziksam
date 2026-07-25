import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SplashScreenComponent } from './components/splash-screen/splash-screen.component';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './register/register.component';
import { HomeComponent } from './home/home.component';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { ClothesListComponent } from './components/clothes-list/clothes-list.component';
import { ProductDetailsComponent } from './components/product-details/product-details.component';
import { AddBagComponent } from './components/add-bag/add-bag.component';
import { SearchComponent } from './components/search/search.component';
import { MenComponent } from './components/men/men.component';
import { WomenComponent } from './components/women/women.component';
import { KidsComponent } from './components/kids/kids.component';

const routes: Routes = [
  { path: '', redirectTo: '/splash-screen', pathMatch: 'full' },
  { path: 'splash-screen', component: SplashScreenComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'header', component: HeaderComponent },
  { path: 'home', component: HomeComponent },
  { path: 'footer', component: FooterComponent },
  { path: 'clothes', component: ClothesListComponent },
  { path: 'product-details', component: ProductDetailsComponent },
  { path: 'add-bag', component: AddBagComponent },
  { path: 'search', component: SearchComponent },
  { path: 'men', component: MenComponent },
  { path: 'women', component: WomenComponent },
  { path: 'kids', component: KidsComponent },
];

@NgModule({
  imports: [ RouterModule.forRoot( routes, {useHash: true }) ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
