import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SelectModule } from 'primeng/select';
import { IEvent, IEventQueryParams } from '../../core/models/event.model';
import { EventSearch } from './components/event-search/event-search';
import { EventItem } from './components/event-item/event-item';
import { EventFilters } from './components/event-filters/event-filters';
import { ActivatedRoute, Router } from '@angular/router';
import { Event } from '../../core/services/event';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { tap } from 'rxjs';

@Component({
    selector: 'app-events-list',
    standalone: true,
    imports: [CommonModule, EventSearch, EventItem, EventFilters, FormsModule, SelectModule],
    templateUrl: './events-list.html',
    styleUrl: './events-list.scss',
})
export class EventsList implements OnInit {
    private eventService = inject(Event);
    private route = inject(ActivatedRoute);
    // private allEvents = signal<IEvent[]>(MOCK_EVENTS);
    private router = inject(Router);
    private destroyRef = inject(DestroyRef);

    public events = signal<IEvent[]>([]);
    public isLoading = this.eventService.loading;

    public searchQuery = signal('');
    public selectedSort = signal('date');

    public sortOptions = [
        { label: 'Date', value: 'startDateTime' },
        { label: 'Title', value: 'title' },
    ];

    ngOnInit(): void {
        this.route.queryParams
            .pipe(
                takeUntilDestroyed(this.destroyRef),
                tap((params) => {
                    this.searchQuery.set(params['search'] || '');
                    this.fetchEventsFromBackend(params);
                })
            )
            .subscribe();
    }

    private fetchEventsFromBackend(params: any): void {
        const queryParams: IEventQueryParams = {
            searchKeyword: params['search'] || undefined,
            eventTypeId: params['cats'] ? Number(params['cats'].split(',')[0]) : undefined,
            location: params['locs'] || undefined,
            pageNumber: params['page'] ? Number(params['page']) : 1,
            pageSize: 10,
        };

        this.eventService
            .getEvents(queryParams)
            .pipe(tap((data) => this.events.set(data)))
            .subscribe();
    }

    onSearch(query: string) {
        this.updateUrl({ search: query || null, page: 1 });
    }

    onFilter(filterData: any) {
        this.updateUrl({
            cats: filterData.categories?.length ? filterData.categories.join(',') : null,
            locs: filterData.locations?.length ? filterData.locations.join(',') : null,
            page: 1,
        });
    }

    private updateUrl(params: any) {
        this.router.navigate([], {
            relativeTo: this.route,
            queryParams: params,
            queryParamsHandling: 'merge',
        });
    }

    onSortChange(value: string) {
        this.selectedSort.set(value);
        this.router.navigate([], {
            relativeTo: this.route,
            queryParams: { sort: value },
            queryParamsHandling: 'merge',
        });
    }
}
