import { Component, computed, signal } from '@angular/core';
import { IEvent } from '../../shared/models/event.interface';
import { MOCK_EVENTS } from '../home/components/upcoming-events/upcoming-events';
import { EventSearch } from './components/event-search/event-search';
import { EventItem } from './components/event-item/event-item';
import { EventFilters } from './components/event-filters/event-filters';
import { FormsModule } from '@angular/forms';
import { DropdownModule } from 'primeng/dropdown';

@Component({
    selector: 'app-events-list',
    imports: [EventSearch, EventItem, EventFilters, FormsModule, DropdownModule],
    templateUrl: './events-list.html',
    styleUrl: './events-list.scss',
})
export class EventsList {
    private allEvents = signal<IEvent[]>(MOCK_EVENTS);
    searchQuery = signal('');
    selectedCategories = signal<string[]>([]);

    filteredEvents = computed(() => {
        return this.allEvents().filter((event) => {
            const matchesSearch = event.title
                .toLowerCase()
                .includes(this.searchQuery().toLowerCase());
            const matchesCategory =
                this.selectedCategories().length === 0 ||
                this.selectedCategories().includes(event.category);
            return matchesSearch && matchesCategory;
        });
    });
}
