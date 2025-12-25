import { Component, input } from '@angular/core';
import { IEvent } from '../../../../../core/models/event.model';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { TagModule } from 'primeng/tag';
import { RouterLink } from '@angular/router';
@Component({
    selector: 'app-trending-event-item',
    imports: [CommonModule, CardModule, TagModule,RouterLink],
    templateUrl: './trending-event-item.html',
    styleUrl: './trending-event-item.scss',
})
export class TrendingEventItem {
    event = input.required<IEvent>();
}
