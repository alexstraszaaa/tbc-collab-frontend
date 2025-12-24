import { Component, input } from '@angular/core';
import { IActivity } from '../../../../core/models/event.model';
import { CommonModule } from '@angular/common';
import { TimelineModule } from 'primeng/timeline';

@Component({
    selector: 'app-event-agenda',
    imports: [CommonModule, TimelineModule],
    templateUrl: './event-agenda.html',
    styleUrl: './event-agenda.scss',
})
export class EventAgenda {
    public agenda = input.required<IActivity[]>();
}
