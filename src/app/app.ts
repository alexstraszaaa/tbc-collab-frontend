import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { SliderModule } from 'primeng/slider';

@Component({
    selector: 'app-root',
    imports: [RouterOutlet, SliderModule, FormsModule],
    templateUrl: './app.html',
    styleUrl: './app.scss',
})
export class App {
    value!: string;
    isLoggedIn: boolean = localStorage.getItem('currentUser') ? true : false;
    protected readonly title = signal('event-management');
}
