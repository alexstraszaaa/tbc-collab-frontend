import { Routes } from '@angular/router';
import { Authentication } from './authentication';

export const AUTH_ROUTES: Routes = [
  {
    path: '',
    component: Authentication,
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { 
        path: 'login', 
        loadComponent: () => import('./components/login/login').then(m => m.Login) 
      },
      { 
        path: 'register', 
        loadComponent: () => import('./components/register/register').then(m => m.RegisterUser) 
      },
      { 
        path: 'forgot-password', 
        loadComponent: () => import('./components/forgot-password/forgot-password').then(m => m.ForgotPassword) 
      }
    ]
  }
];