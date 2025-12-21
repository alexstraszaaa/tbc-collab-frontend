import { CommonModule } from '@angular/common';
import { Component, input } from '@angular/core';
import { ButtonModule } from 'primeng/button';
@Component({
    selector: 'app-event-featured',
    imports: [CommonModule, ButtonModule],
    templateUrl: './event-featured.html',
    styleUrl: './event-featured.scss',
})
export class EventFeatured {
    organizer = input.required<{
        name: string;
        role: string;
        department: string;
        avatar: string;
    }>();
}
