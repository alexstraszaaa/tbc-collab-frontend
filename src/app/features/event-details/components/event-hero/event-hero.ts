import { Component, computed, input } from '@angular/core';
import { IEvent } from '../../../../shared/models/event.interface';
import { CommonModule } from '@angular/common';
import { ProgressBarModule } from 'primeng/progressbar';
@Component({
    selector: 'app-event-hero',
    imports: [CommonModule, ProgressBarModule],
    templateUrl: './event-hero.html',
    styleUrl: './event-hero.scss',
})
export class EventHero {
    public event = input.required<IEvent>();

    capacityPercentage = computed(() => {
        const e = this.event();
        if (!e) return 0;
        return Math.round((e.capacity.registered / e.capacity.max) * 100);
    });
}
