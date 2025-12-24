import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';

@Component({
    selector: 'app-top-events',
    imports: [CommonModule, TableModule, ButtonModule, TagModule],
    templateUrl: './top-events.html',
    styleUrl: './top-events.scss',
})
export class TopEvents {
    readonly topEvents = signal([
        {
            rank: 1,
            name: 'Annual Team Building Summit',
            category: 'Team Building',
            date: 'Jan 18, 2025',
            registrations: 142,
            capacity: 150,
            utilization: 95,
            waitlist: 24,
        },
        {
            rank: 2,
            name: 'Innovation Hackathon 2025',
            category: 'Workshop',
            date: 'Mar 10-12, 2025',
            registrations: 156,
            capacity: 180,
            utilization: 87,
            waitlist: 18,
        },
        {
            rank: 3,
            name: 'Yoga & Meditation Sessions',
            category: 'Wellness',
            date: 'Weekly',
            registrations: 87,
            capacity: 100,
            utilization: 87,
            waitlist: 15,
        },
        {
            rank: 4,
            name: 'Happy Friday: Game Night',
            category: 'Happy Friday',
            date: 'Jan 24, 2025',
            registrations: 50,
            capacity: 50,
            utilization: 100,
            waitlist: 12,
        },
        {
            rank: 5,
            name: 'Annual Company Picnic',
            category: 'Team Building',
            date: 'Feb 15, 2025',
            registrations: 198,
            capacity: 250,
            utilization: 79,
            waitlist: 8,
        },
    ]);

    getRankClass(rank: number): string {
        if (rank === 1) return 'rank-gold';
        if (rank === 2) return 'rank-silver';
        if (rank === 3) return 'rank-bronze';
        return 'rank-default';
    }

    viewFullReport() {
        console.log('Navigating to full report...');
    }
}
