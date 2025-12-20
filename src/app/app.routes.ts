import { Routes } from '@angular/router';
import { AUTH_ROUTES } from './features/authentication/auth.routes';

export const routes: Routes = [
    {
        path: 'auth',
        loadChildren: () =>
            import('./features/authentication/auth.routes').then((m) => AUTH_ROUTES),
    },
    { path: '', redirectTo: 'auth', pathMatch: 'full' },
];
