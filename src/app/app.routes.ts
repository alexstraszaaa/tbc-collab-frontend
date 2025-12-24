import { Routes } from '@angular/router';
import { AUTH_ROUTES } from './features/authentication/auth.routes';
import { MainLayout } from './features/main-layout/main-layout';
import { publicGuard } from './core/guards/public-guard';
import { authGuard } from './core/guards/auth-guard';
import { adminGuard } from './core/guards/admin-guard';

export const routes: Routes = [
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    {
        path: 'auth',
        canActivate: [publicGuard],
        children: AUTH_ROUTES,
    },
    {
        path: '',
        component: MainLayout,

        children: [
            { path: '', redirectTo: 'home', pathMatch: 'full' },
            {
                path: 'home',
                title: 'BrandHub | Homepage',
                loadComponent: () => import('./features/home/home').then((c) => c.Home),
            },

            {
                path: '',
                canActivate: [authGuard],
                children: [
                    {
                        path: 'events/:id',
                        title: 'BrandHub | Event Details',
                        loadComponent: () =>
                            import('./features/event-details/event-details').then(
                                (c) => c.EventDetails
                            ),
                    },
                    {
                        path: 'events',
                        title: 'BrandHub | Browse Events',
                        loadComponent: () =>
                            import('./features/events-list/events-list').then((c) => c.EventsList),
                    },
                    {
                        path: 'notifications',
                        title: 'BrandHub | Notifications',
                        loadComponent: () =>
                            import('./features/notifications-list/notifications-list').then(
                                (c) => c.NotificationsList
                            ),
                    },
                ],
            },

            {
                path: 'event-management',
                canActivate: [adminGuard],
                loadChildren: () =>
                    import('./features/event-management/event-management.routes').then(
                        (c) => c.EVENT_MANAGEMENT_ROUTES
                    ),
            },
            {
                path: 'analytics',
                canActivate: [adminGuard],
                loadComponent: () =>
                    import('./features/analytics/analytics').then((c) => c.Analytics),
            },
        ],
    },
    {
        path: '**',
        redirectTo: 'home',
    },
];
