import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SelectModule } from 'primeng/select';
import { IEvent } from '../../shared/models/event.interface';
import { MOCK_EVENTS } from '../home/components/upcoming-events/upcoming-events';
import { EventSearch } from './components/event-search/event-search';
import { EventItem } from './components/event-item/event-item';
import { EventFilters } from './components/event-filters/event-filters';

@Component({
    selector: 'app-events-list',
    standalone: true,
    imports: [CommonModule, EventSearch, EventItem, EventFilters, FormsModule, SelectModule],
    templateUrl: './events-list.html',
    styleUrl: './events-list.scss',
})
export class EventsList {
    private allEvents = signal<IEvent[]>(MOCK_EVENTS);

    searchQuery = signal('');
    selectedCategories = signal<string[]>([]);
    selectedLocations = signal<string[]>([]);
    dateRange = signal<{ from: Date | null; to: Date | null }>({ from: null, to: null });

    selectedSort = signal('date');
    sortOptions = [
        { label: 'Date', value: 'date' },
        { label: 'Title', value: 'title' },
    ];

    filteredEvents = computed(() => {
        let events = this.allEvents().filter((event) => {
            const matchesSearch = event.title
                .toLowerCase()
                .includes(this.searchQuery().toLowerCase());

            const matchesCategory =
                this.selectedCategories().length === 0 ||
                this.selectedCategories().includes(event.category);

            const matchesLocation =
                this.selectedLocations().length === 0 ||
                this.selectedLocations().includes(event.location.venueName);

            const eventDate = new Date(event.date);
            const matchesDate =
                (!this.dateRange().from || eventDate >= this.dateRange().from!) &&
                (!this.dateRange().to || eventDate <= this.dateRange().to!);

            return matchesSearch && matchesCategory && matchesLocation && matchesDate;
        });

        return events.sort((a, b) => {
            if (this.selectedSort() === 'date') {
                return new Date(a.date).getTime() - new Date(b.date).getTime();
            } else if (this.selectedSort() === 'title') {
                return a.title.localeCompare(b.title);
            }
            return 0;
        });
    });

    onSearch(query: string) {
        this.searchQuery.set(query);
    }

    onFilter(filterData: any) {
        this.selectedCategories.set(filterData.categories);
        this.selectedLocations.set(filterData.locations);
        this.dateRange.set(filterData.range);
    }

    onSortChange() {}
}
