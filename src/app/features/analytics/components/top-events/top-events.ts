import { Component, input, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { ITopEvent } from '../../../../core/models/analytics.model';

@Component({
    selector: 'app-top-events',
    imports: [CommonModule, TableModule, ButtonModule, TagModule],
    templateUrl: './top-events.html',
    styleUrl: './top-events.scss',
})
export class TopEvents {
    events = input.required<ITopEvent[]>();

    getRankClass(rank: number): string {
        if (rank === 1) return 'rank-gold';
        if (rank === 2) return 'rank-silver';
        if (rank === 3) return 'rank-bronze';
        return 'rank-default';
    }
}
