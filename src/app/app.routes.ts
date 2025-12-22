import { Routes } from '@angular/router';
import { AUTH_ROUTES } from './features/authentication/auth.routes';
import { MainLayout } from './features/main-layout/main-layout';

export const routes: Routes = [
    {
        path: 'auth',
        loadChildren: () =>
            import('./features/authentication/auth.routes').then((m) => AUTH_ROUTES),
    },
    { path: '', redirectTo: 'home', pathMatch: 'full' },
    {
        path: '',
        component: MainLayout,
        children: [
            { path: '', redirectTo: 'home', pathMatch: 'full' },
            {
                path: 'home',
                loadComponent: () => import('./features/home/home').then((c) => c.Home),
            },
            {
                path: 'events/:id',
                loadComponent: () =>
                    import('./features/event-details/event-details').then((c) => c.EventDetails),
            },
            {
                path: 'events',
                loadComponent: () =>
                    import('./features/events-list/events-list').then((c) => c.EventsList),
            },
            {
                path: 'notifications',
                loadComponent: () =>
                    import('./features/notifications-list/notifications-list').then(
                        (c) => c.NotificationsList
                    ),
            },
            {
                path: 'event-management',
                loadChildren: () =>
                    import('./features/event-management/event-management.routes').then(
                        (c) => c.EVENT_MANAGEMENT_ROUTES
                    ),
            },
        ],
    },
    {
        path: '**',
        redirectTo: 'auth/login',
    },
];
