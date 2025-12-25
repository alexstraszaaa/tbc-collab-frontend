import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SelectModule } from 'primeng/select';
import { IEvent } from '../../core/models/event.model';
import { EventSearch } from './components/event-search/event-search';
import { EventItem } from './components/event-item/event-item';
import { EventFilters } from './components/event-filters/event-filters';
import { Event } from '../../core/services/event';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PaginatorModule } from 'primeng/paginator';
import { filter, tap } from 'rxjs';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
    selector: 'app-events-list',
    standalone: true,
    imports: [
        CommonModule,
        EventSearch,
        EventItem,
        EventFilters,
        FormsModule,
        SelectModule,
        PaginatorModule,
    ],
    templateUrl: './events-list.html',
    styleUrl: './events-list.scss',
})
export class EventsList implements OnInit {
    private eventService = inject(Event);
    private destroyRef = inject(DestroyRef);
    private route = inject(ActivatedRoute);
    private router = inject(Router);

    private allEvents = signal<IEvent[]>([]);

    public searchQuery = signal('');
    public selectedCategories = signal<string[]>([]);
    public selectedSort = signal('date');
    public isLoading = this.eventService.loading;
    public fromDate = signal<Date | null>(null);
    public toDate = signal<Date | null>(null);

    public first = signal(0);
    public rows = signal(5);

    public readonly sortOptions = [
        { label: 'Date', value: 'date' },
        { label: 'Name (A-Z)', value: 'title' },
    ];

    public filteredEvents = computed(() => {
        let list = [...this.allEvents()];
        const search = this.searchQuery().toLowerCase();
        const cats = this.selectedCategories();
        const from = this.fromDate();
        const to = this.toDate();

        if (search) {
            list = list.filter(
                (e) =>
                    e.title.toLowerCase().includes(search) ||
                    e.description?.toLowerCase().includes(search)
            );
        }

        if (cats.length > 0) {
            list = list.filter((e) => cats.includes(e.categoryName));
        }

        if (from || to) {
            list = list.filter((e) => {
                const eventDate = new Date(e.startDateTime);
                const isAfterFrom = from ? eventDate >= new Date(from) : true;
                const isBeforeTo = to ? eventDate <= new Date(to) : true;
                return isAfterFrom && isBeforeTo;
            });
        }

        list.sort((a, b) => {
            if (this.selectedSort() === 'date') {
                return new Date(b.startDateTime).getTime() - new Date(a.startDateTime).getTime();
            }
            return a.title.localeCompare(b.title);
        });

        return list;
    });

    public pagedEvents = computed(() => {
        const start = this.first();
        return this.filteredEvents().slice(start, start + this.rows());
    });

    ngOnInit(): void {
        const params = this.route.snapshot.queryParams;

        if (params['search']) this.searchQuery.set(params['search']);
        if (params['cats']) this.selectedCategories.set(params['cats'].split(','));
        if (params['from']) this.fromDate.set(new Date(params['from']));
        if (params['to']) this.toDate.set(new Date(params['to']));
        this.fetchAllEvents();
    }

    private fetchAllEvents(): void {
        this.eventService
            .getEvents({ pageNumber: 1, pageSize: 1000 })
            .pipe(
                takeUntilDestroyed(this.destroyRef),
                tap((data) => {
                    this.allEvents.set(data || []);
                })
            )
            .subscribe();
    }

    onSearch(query: string) {
        this.searchQuery.set(query);
        this.first.set(0);
        this.updateUrl();
    }

    onFilter(filterData: any) {
        this.selectedCategories.set(filterData.categories || []);
        this.fromDate.set(filterData.fromDate);
        this.toDate.set(filterData.toDate);
        this.first.set(0);
        this.updateUrl();
    }

    onPageChange(event: any) {
        this.first.set(event.first);
        this.rows.set(event.rows);
    }

    onSortChange(value: string) {
        this.selectedSort.set(value);
    }

    private updateUrl() {
        this.router.navigate([], {
            relativeTo: this.route,
            queryParams: {
                search: this.searchQuery() || null,
                cats: this.selectedCategories().length ? this.selectedCategories().join(',') : null,
                from: this.fromDate()?.toISOString().split('T')[0] || null,
                to: this.toDate()?.toISOString().split('T')[0] || null,
            },
            queryParamsHandling: 'merge',
        });
    }
}
