import { CommonModule } from '@angular/common';
import { Component, input, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SelectModule } from 'primeng/select';

@Component({
    selector: 'app-notification-filters',
    imports: [CommonModule, FormsModule, SelectModule],
    templateUrl: './notification-filters.html',
    styleUrl: './notification-filters.scss',
})
export class NotificationFilters {
    counts = input<{ [key: string]: number }>({});

    public filterChange = output<string>();
    public sortChange = output<string>();

    activeFilter = signal('all');
    selectedSort = signal('date');

    readonly filters = [
        { id: 'all', label: 'All' },
        { id: 'unread', label: 'Unread' },
        { id: 'Registration', label: 'Registered' },
        { id: 'Waitlisted', label: 'Waitlisted' },
        { id: 'Cancelled', label: 'Cancelled' },
    ];

    readonly sortOptions = [
        { label: 'Date', value: 'date' },
        { label: 'Title', value: 'title' },
    ];

    setFilter(id: string) {
        this.activeFilter.set(id);
        this.filterChange.emit(id);
    }

    onSortChange(value: string) {
        this.selectedSort.set(value);
        this.sortChange.emit(value);
    }
}
