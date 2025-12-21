import { CommonModule } from '@angular/common';
import { Component, output } from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
@Component({
    selector: 'app-event-search',
    imports: [CommonModule, InputTextModule, IconFieldModule, InputIconModule],
    templateUrl: './event-search.html',
    styleUrl: './event-search.scss',
})
export class EventSearch {
    searchChange = output<string>();

    onInput(event: Event): void {
        const value = (event.target as HTMLInputElement).value;
        this.searchChange.emit(value);
    }
}
