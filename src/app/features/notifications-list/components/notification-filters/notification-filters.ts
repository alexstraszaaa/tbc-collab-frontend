import { CommonModule } from '@angular/common';
import { Component, output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SelectModule } from 'primeng/select';

@Component({
    selector: 'app-notification-filters',
    imports: [CommonModule, FormsModule, SelectModule],
    templateUrl: './notification-filters.html',
    styleUrl: './notification-filters.scss',
})
export class NotificationFilters {
    public filterChange = output<string>();
    public sortChange = output<string>();

    activeFilter = signal('all');

    sortOptions = [
        { label: 'Most Recent', value: 'recent' },
        { label: 'Oldest', value: 'oldest' },
        { label: 'Unread First', value: 'unread' },
    ];

    selectedSort = signal('recent');

    filters = [
        { id: 'all', label: 'All', count: 47 },
        { id: 'unread', label: 'Unread', count: 8 },
        { id: 'registrations', label: 'Registrations', count: 23 },
        { id: 'reminders', label: 'Reminders', count: 15 },
        { id: 'updates', label: 'Updates', count: 9 },
    ];

    setFilter(id: string) {
        this.activeFilter.set(id);
        this.filterChange.emit(id);
    }

    onSortChange(value: any) {
        this.sortChange.emit(value);
    }
}
