import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';
import { IEvent } from '../../../../shared/models/event.interface';

@Component({
    selector: 'app-event-info-aside',
    imports: [CommonModule],
    templateUrl: './event-info-aside.html',
    styleUrl: './event-info-aside.scss',
})
export class EventInfoAside {
    public event = input.required<IEvent>();
}
