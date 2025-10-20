import { Routes } from '@angular/router';
import { Home } from './features/home/pages/home/home';
import { About } from './features/home/pages/about/about';
import { NotFound } from './features/home/pages/not-found/not-found';
import { ProductsListComponent } from './features/products/pages/list/list.component';
import { Login } from './features/home/pages/login/login';
import { Register } from './features/home/pages/register/register';

export const routes: Routes = [
  { path: '', component: Home, pathMatch: 'full' },
  { path: 'about', component: About },
  { path: 'products', component: ProductsListComponent },
  { path: 'login', component: Login },
  { path: 'register', component: Register },
  { path: '**', component: NotFound }
];
