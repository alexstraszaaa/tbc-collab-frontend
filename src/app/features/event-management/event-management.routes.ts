import { Routes } from '@angular/router';

export const EVENT_MANAGEMENT_ROUTES: Routes = [
    {
        path: '',
        loadComponent: () => import('./event-management').then((m) => m.EventManagement),
        children: [
            {
                path: '',
                redirectTo: 'list',
                pathMatch: 'full',
            },
            {
                path: 'list',
                loadComponent: () =>
                    import('./components/admin-events-list/admin-events-list').then(
                        (m) => m.AdminEventsList
                    ),
            },
            {
                path: 'add-event',
                loadComponent: () =>
                    import('./components/admin-event-editor/admin-event-editor').then(
                        (m) => m.AdminEventEditor
                    ),
            },
            {
                path: 'edit/:id',
                loadComponent: () =>
                    import('./components/admin-event-editor/admin-event-editor').then(
                        (m) => m.AdminEventEditor
                    ),
            },
            {
                path: 'details/:id',
                loadComponent: () =>
                    import('./components/admin-event-details/admin-event-details').then(
                        (m) => m.AdminEventDetails
                    ),
            },
        ],
    },
];
