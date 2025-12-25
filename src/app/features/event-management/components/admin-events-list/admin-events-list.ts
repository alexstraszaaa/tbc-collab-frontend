import { CommonModule } from '@angular/common';
import {
    Component,
    computed,
    DestroyRef,
    effect,
    inject,
    OnInit,
    signal,
    ViewChild,
} from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { ProgressBarModule } from 'primeng/progressbar';
import { TagModule } from 'primeng/tag';
import { Table, TableModule } from 'primeng/table';
import { IEvent } from '../../../../core/models/event.model';
import { AdminEventSearch } from './admin-event-search/admin-event-search';
import { IEventSearchParams } from './admin-event-search/models/event-search.model';
import { RouterLink } from '@angular/router';
import { Event } from '../../../../core/services/event';
import { forkJoin, tap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
@Component({
    selector: 'app-admin-events-list',
    imports: [
        CommonModule,
        TableModule,
        ButtonModule,
        TagModule,
        ProgressBarModule,
        AdminEventSearch,
        RouterLink,
    ],
    templateUrl: './admin-events-list.html',
    styleUrl: './admin-events-list.scss',
})
export class AdminEventsList implements OnInit {
    @ViewChild('dt') dt: Table | undefined;

    private eventService = inject(Event);
    private destroyRef = inject(DestroyRef);

    private allEvents = signal<IEvent[]>([]);

    public currentFilters = signal<IEventSearchParams>({});
    public isLoading = this.eventService.loading;
    public selectedEvents = signal<IEvent[]>([]);

    public totalItems = signal(0);
    public pageSize = signal(10);
    public currentPage = signal(1);

    public cols = [
        { field: 'title', header: 'Event Title' },
        { field: 'category', header: 'Category' },
        { field: 'startDate', header: 'Start Date' },
        { field: 'venue', header: 'Venue' },
        { field: 'confirmedCount', header: 'Confirmed' },
        { field: 'maxCapacity', header: 'Max Capacity' },
    ];

    public filteredEvents = computed(() => {
        let list = [...this.allEvents()];
        const filters = this.currentFilters();
        const search = (filters.searchKeyword || '').toLowerCase();

        if (search) {
            list = list.filter(
                (e) =>
                    e.title.toLowerCase().includes(search) ||
                    e.description?.toLowerCase().includes(search) ||
                    e.location?.venueName?.toLowerCase().includes(search)
            );
        }

        if (filters.status) {
            const now = new Date();
            if (filters.status === 'upcoming') {
                list = list.filter((e) => new Date(e.startDateTime) > now);
            } else if (filters.status === 'past') {
                list = list.filter((e) => new Date(e.startDateTime) < now);
            }
        }

        if (filters.category) {
            list = list.filter(
                (e) => e.categoryName?.toLowerCase() === filters.category?.toLowerCase()
            );
        }

        if (filters.sort) {
            list.sort((a, b) => {
                const dateA = new Date(a.startDateTime).getTime();
                const dateB = new Date(b.startDateTime).getTime();
                if (filters.sort === 'date_desc') return dateB - dateA;
                if (filters.sort === 'date_asc') return dateA - dateB;
                if (filters.sort === 'title_asc') return a.title.localeCompare(b.title);
                return 0;
            });
        }

        return list;
    });

    ngOnInit(): void {
        this.fetchAllEvents();
    }

    private fetchAllEvents(): void {
        this.eventService
            .getAdminPagedEvents(1, 1000, {})
            .pipe(
                takeUntilDestroyed(this.destroyRef),
                tap((res) => {
                    this.allEvents.set(res.events || []);
                })
            )
            .subscribe();
    }

    public exportCSV() {
        if (!this.dt) return;

        const dataToExport = this.filteredEvents().map((event) => ({
            ...event,

            venue: event.location?.venueName || 'N/A',
            startDate: new Date(event.startDateTime).toLocaleDateString(),
        }));

        const originalValue = this.dt.value;
        this.dt.value = dataToExport;

        this.dt.exportCSV();

        this.dt.value = originalValue;
    }

    public getCapacityValue(event: IEvent): number {
        const max = event.capacitySettings?.maxCapacity ?? event.maxCapacity ?? 0;
        const confirmed = event.confirmedCount;
        if (!max || max === 0) return 0;
        return Math.min(Math.round((confirmed / max) * 100), 100);
    }

    public deleteEvent(id: number) {
        this.eventService
            .deleteEventById(id)
            .pipe(
                takeUntilDestroyed(this.destroyRef),
                tap(() => {
                    this.allEvents.update((prev: IEvent[]) => prev.filter((e) => e.id !== id));
                })
            )
            .subscribe();
    }

    public onSearchChanged(params: IEventSearchParams) {
        this.currentFilters.set(params);
        if (this.dt) {
            this.dt.first = 0;
        }
    }

    public deleteSelectedEvents(): void {
        const selected = this.selectedEvents();
        if (selected.length === 0) {
            return;
        }

        const deleteRequests = selected.map((event) =>
            this.eventService.deleteEventById(event.eventId)
        );

        forkJoin(deleteRequests)
            .pipe(
                takeUntilDestroyed(this.destroyRef),
                tap(() => {
                    const deletedIds = selected.map((s) => s.id);
                    this.allEvents.update((prev: IEvent[]) =>
                        prev.filter((e) => !deletedIds.includes(e.id))
                    );
                    this.selectedEvents.set([]);
                })
            )
            .subscribe();
    }
}
