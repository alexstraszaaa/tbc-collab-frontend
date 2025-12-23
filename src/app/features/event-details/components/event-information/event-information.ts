import { Component, input } from '@angular/core';
import { IEvent } from '../../../../core/models/event.model';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
@Component({
    selector: 'app-event-information',
    imports: [CommonModule, ButtonModule],
    templateUrl: './event-information.html',
    styleUrl: './event-information.scss',
})
export class EventInformation {
    public event = input.required<IEvent>();
}
