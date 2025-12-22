import { CommonModule } from '@angular/common';
import { Component, signal, ViewChild } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { ProgressBarModule } from 'primeng/progressbar';
import { TagModule } from 'primeng/tag';
import { Table, TableModule } from 'primeng/table';
import { IEvent } from '../../../../shared/models/event.interface';
import { MOCK_EVENTS } from '../../../home/components/upcoming-events/upcoming-events';
import { AdminEventSearch } from './admin-event-search/admin-event-search';
import { IEventSearchParams } from './admin-event-search/models/event-search.model';
import { RouterLink } from '@angular/router';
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
export class AdminEventsList {
    @ViewChild('dt') dt: Table | undefined;
    public events = signal<IEvent[]>(MOCK_EVENTS);
    public selectedEvents = signal<IEvent[]>([]);

    public exportCSV() {
        if (!this.dt) return;

        // const dataToExport = this.events();

        this.dt.columns = [
            { field: 'title', header: 'Event Title' },
            { field: 'date', header: 'Date' },
            { field: 'startTime', header: 'Start Time' },
            { field: 'location.venueName', header: 'Location' },
            { field: 'category', header: 'Category' },
        ];

        try {
            this.dt.exportCSV({ selectionOnly: true });
        } catch (err) {
            console.error('PrimeNG Export Error:', err);
        }
    }

    public getCapacityValue(event: IEvent): number {
        return Math.round((event.capacity.registered / event.capacity.max) * 100);
    }

    public deleteEvent(id: string) {
        this.events.update((prev) => prev.filter((e) => e.id !== id));
    }

    onSearchChanged(params: IEventSearchParams) {
        // Send 'params' to your backend service here
        console.log('Search params to backend:', params);
    }
}
