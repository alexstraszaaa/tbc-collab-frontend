import { Component, DestroyRef, inject, signal } from '@angular/core';
import { UpcomingEventItem } from './upcoming-event-item/upcoming-event-item';
import { IEvent } from '../../../../core/models/event.model';
import { Event } from '../../../../core/services/event';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { map, tap } from 'rxjs';
import { Auth } from '../../../../core/services/auth';

@Component({
    selector: 'app-upcoming-events',
    imports: [UpcomingEventItem],
    templateUrl: './upcoming-events.html',
    styleUrl: './upcoming-events.scss',
})
export class UpcomingEvents {
    private eventService = inject(Event);
    private destroyRef = inject(DestroyRef);
    private authService = inject(Auth);
    private currentUser = this.authService.currentUser;

    public events = signal<IEvent[]>([]);
    public isLoading = this.eventService.loading;

    ngOnInit(): void {
        // console.log(this.currentUser()?.id)
        this.eventService
            .getEventsByUserId(this.currentUser()?.id!)
            .pipe(
                takeUntilDestroyed(this.destroyRef),
                tap((data: IEvent[]) => {
                    this.events.set(data);
                })
            )
            .subscribe();
    }
}
