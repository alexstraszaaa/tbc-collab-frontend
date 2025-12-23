import { Routes } from '@angular/router';
import { Authentication } from './authentication';
import { Login } from './components/login/login';
import { RegisterUser } from './components/register/register';
import { ForgotPassword } from './components/forgot-password/forgot-password';

export const AUTH_ROUTES: Routes = [
  {
    path: '',
    component: Authentication,
    children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' },
      { 
        path: 'login', 
        component: Login
      },
      { 
        path: 'register', 
        component: RegisterUser
      },
      { 
        path: 'forgot-password', 
        component: ForgotPassword
      }
    ]
  }
];