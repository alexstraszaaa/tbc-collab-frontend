import { Component, input } from '@angular/core';
import { IEvent } from '../../../../shared/models/event.interface';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
    selector: 'app-event-item',
    imports: [CommonModule, RouterModule],
    templateUrl: './event-item.html',
    styleUrl: './event-item.scss',
})
export class EventItem {
    public event = input.required<IEvent>();
}
