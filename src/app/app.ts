import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Loading } from './core/services/loading';
import { ProgressSpinner } from 'primeng/progressspinner';
@Component({
    selector: 'app-root',
    imports: [RouterOutlet, ProgressSpinner],
    templateUrl: './app.html',
    styleUrl: './app.scss',
})
export class App {
    protected readonly title = signal('event-management');
    protected loadingService = inject(Loading);
}
