import { Component, inject, input, output } from '@angular/core';
import { IEvent } from '../../../../shared/models/event.interface';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';

@Component({
    selector: 'app-event-item',
    imports: [CommonModule, RouterModule],
    templateUrl: './event-item.html',
    styleUrl: './event-item.scss',
})
export class EventItem {
    private router = inject(Router);
    public event = input.required<IEvent>();

    navigateToDetails() {
        this.router.navigate(['/events', this.event().id]);
    }
}
