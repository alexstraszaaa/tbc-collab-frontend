import {
    ApplicationConfig,
    provideBrowserGlobalErrorListeners,
    provideZonelessChangeDetection,
} from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { providePrimeNG } from 'primeng/config';
import { MyCustomPreset } from './shared/ui/styles/my-theme-preset';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async'; // <--- 1. Import this
import { provideHttpClient } from '@angular/common/http';
export const appConfig: ApplicationConfig = {
    providers: [
        provideBrowserGlobalErrorListeners(),
        provideZonelessChangeDetection(),
        provideRouter(routes),
        provideAnimationsAsync(),
        providePrimeNG({
            theme: {
                preset: MyCustomPreset,
                options: {
                    darkModeSelector: false,
                },
            },
        }),
        provideHttpClient()
    ],
};
