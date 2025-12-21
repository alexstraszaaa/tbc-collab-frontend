import { Component, signal } from '@angular/core';
import { IEvent } from '../../../../shared/models/event.interface';
import { MOCK_EVENTS } from '../upcoming-events/upcoming-events';
import { TrendingEventItem } from './trending-event-item/trending-event-item';

@Component({
    selector: 'app-trending-events',
    imports: [TrendingEventItem],
    templateUrl: './trending-events.html',
    styleUrl: './trending-events.scss',
})
export class TrendingEvents {
    public trendingEvents = signal<IEvent[]>(MOCK_EVENTS);
}
