import { Component, inject, input } from '@angular/core';
import { IEvent } from '../../../../../shared/models/event.interface';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
    selector: 'app-upcoming-event-item',
    imports: [CommonModule],
    templateUrl: './upcoming-event-item.html',
    styleUrl: './upcoming-event-item.scss',
})
export class UpcomingEventItem {
    private router = inject(Router);
    public event = input.required<IEvent>();

    navigateToDetails(): void {
        this.router.navigate(['/events', this.event().id]);
    }
}
