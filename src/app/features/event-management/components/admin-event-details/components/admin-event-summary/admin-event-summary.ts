import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { IEvent } from '../../../../../../shared/models/event.interface';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-admin-event-summary',
    imports: [CommonModule, TagModule, ButtonModule,RouterLink],
    templateUrl: './admin-event-summary.html',
    styleUrl: './admin-event-summary.scss',
})
export class AdminEventSummary {
    public event = input.required<IEvent>();
}
