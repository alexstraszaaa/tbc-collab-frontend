import { Component, DestroyRef, inject, signal } from '@angular/core';
import { UpcomingEventItem } from './upcoming-event-item/upcoming-event-item';
import { IEvent } from '../../../../core/models/event.model';
import { Event } from '../../../../core/services/event';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { tap } from 'rxjs';

@Component({
    selector: 'app-upcoming-events',
    imports: [UpcomingEventItem],
    templateUrl: './upcoming-events.html',
    styleUrl: './upcoming-events.scss',
})
export class UpcomingEvents {
    private eventService = inject(Event);
    private destroyRef = inject(DestroyRef);

    public events = signal<IEvent[]>([]);
    public isLoading = this.eventService.loading;

    ngOnInit(): void {
        this.eventService
            .getMyEvents()
            .pipe(
                takeUntilDestroyed(this.destroyRef),
                tap((data) => this.events.set(data))
            )
            .subscribe();
    }
}
