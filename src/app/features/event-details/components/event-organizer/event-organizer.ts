import { Component, input } from '@angular/core';
import { ISpeaker } from '../../../../shared/models/event.interface';

@Component({
    selector: 'app-event-organizer',
    imports: [],
    templateUrl: './event-organizer.html',
    styleUrl: './event-organizer.scss',
})
export class EventOrganizer {
    public speakers = input.required<ISpeaker[]>();
}
