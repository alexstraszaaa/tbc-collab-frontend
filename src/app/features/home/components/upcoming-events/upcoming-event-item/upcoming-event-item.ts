import { Component, inject, input } from '@angular/core';
import { IEvent } from '../../../../../core/models/event.model';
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
    public userEvent = input.required<IEvent>();

    ngOnInit(){
        // console.log(this.userEvent(), `__________________`)
        // console.log(`_______________`)
    }

    navigateToDetails(): void {
        const id = this.userEvent().eventId || (this.userEvent() as any).id;
        this.router.navigate(['/events', id]);
    }
}
