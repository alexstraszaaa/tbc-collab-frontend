import { Component, DestroyRef, inject, signal } from '@angular/core';
import { IEvent } from '../../../../core/models/event.model';
import { TrendingEventItem } from './trending-event-item/trending-event-item';
import { Event } from '../../../../core/services/event';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { tap } from 'rxjs';

@Component({
    selector: 'app-trending-events',
    imports: [TrendingEventItem],
    templateUrl: './trending-events.html',
    styleUrl: './trending-events.scss',
})
export class TrendingEvents {
    private eventService = inject(Event);
    private destroyRef = inject(DestroyRef);

    public trendingEvents = signal<IEvent[]>([]);
    public isLoading = this.eventService.loading;

    ngOnInit(): void {
        this.loadTrending();
    }

    private loadTrending(): void {
        this.eventService
            .getTrendingEvents()
            .pipe(
                takeUntilDestroyed(this.destroyRef),
                tap((data) => {
                    // console.log(data);
                    this.trendingEvents.set(data);
                })
            )
            .subscribe();
    }
}
