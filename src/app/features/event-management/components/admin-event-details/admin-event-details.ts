import { Component, computed, inject, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { IEvent } from '../../../../shared/models/event.interface';
import { ActivatedRoute } from '@angular/router';
import { MOCK_EVENTS } from '../../../home/components/upcoming-events/upcoming-events';
import { AdminEventSummary } from "./components/admin-event-summary/admin-event-summary";

@Component({
    selector: 'app-admin-event-details',
    imports: [CommonModule, TagModule, ButtonModule, AdminEventSummary],
    templateUrl: './admin-event-details.html',
    styleUrl: './admin-event-details.scss',
})
export class AdminEventDetails {
    private route = inject(ActivatedRoute);

    private eventId = signal(this.route.snapshot.paramMap.get('id'));

    public event = computed(() => MOCK_EVENTS.find((e) => e.id === this.eventId()));

    public goBack(): void {
        window.history.back();
    }
}
