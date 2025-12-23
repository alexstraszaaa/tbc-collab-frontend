import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject, OnInit, signal, ViewChild } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { ProgressBarModule } from 'primeng/progressbar';
import { TagModule } from 'primeng/tag';
import { Table, TableModule } from 'primeng/table';
import { IEvent } from '../../../../core/models/event.model';
import { AdminEventSearch } from './admin-event-search/admin-event-search';
import { IEventSearchParams } from './admin-event-search/models/event-search.model';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Event } from '../../../../core/services/event';
import { takeUntil, tap } from 'rxjs';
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

    public events = signal<IEvent[]>([]);
    public selectedEvents = signal<IEvent[]>([]);
    public isLoading = this.eventService.loading;

    ngOnInit(): void {
        this.loadEvents();
    }

    private loadEvents(params: any = {}): void {
        this.eventService
            .getEvents({ pageSize: 50, pageNumber: 1, ...params })
            .pipe(
                takeUntilDestroyed(this.destroyRef),
                tap((data) => this.events.set(data))
            )
            .subscribe();
    }

    public exportCSV() {
        if (!this.dt) return;
        this.dt.columns = [
            { field: 'title', header: 'Event Title' },
            { field: 'startDateTime', header: 'Start Date' },
            { field: 'location.venueName', header: 'Location' },
            { field: 'eventTypeName', header: 'Category' },
        ];
        this.dt.exportCSV();
    }

    public getCapacityValue(event: IEvent): number {
        if (!event.maxCapacity) return 0;
        return Math.round((event.confirmedCount / event.maxCapacity) * 100);
    }

    public deleteEvent(id: number) {
        this.eventService.deleteEventById(id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe();
        this.events.update((prev) => prev.filter((e) => e.eventId !== id));
    }

    onSearchChanged(params: IEventSearchParams) {
        this.loadEvents(params);
    }
}
