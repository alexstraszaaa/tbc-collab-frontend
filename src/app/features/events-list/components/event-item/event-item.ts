import { Component, inject, input, output } from '@angular/core';
import { IEvent } from '../../../../core/models/event.model';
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
    public eventUser = input.required<IEvent>();

    ngOnInit() {
        console.log(this.eventUser().startDateTime);
    }

    navigateToDetails() {
        console.log(this.eventUser())
        this.router.navigate(['/events', this.eventUser().id]);
    }

}
