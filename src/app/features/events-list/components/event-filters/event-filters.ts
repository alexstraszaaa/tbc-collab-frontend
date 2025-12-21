import { Component, inject, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CheckboxModule } from 'primeng/checkbox';
import { ButtonModule } from 'primeng/button';
import { DatePickerModule } from 'primeng/datepicker';
import { ActivatedRoute } from '@angular/router';
@Component({
    selector: 'app-event-filters',
    standalone: true,
    imports: [CommonModule, FormsModule, CheckboxModule, DatePickerModule, ButtonModule],
    templateUrl: './event-filters.html',
    styleUrl: './event-filters.scss',
})
export class EventFilters {
    filterChange = output<any>();
    private route = inject(ActivatedRoute);

    constructor() {
        this.route.queryParams.subscribe((params) => {
            if (params['cats']) {
                this.selectedCats.set(params['cats'].split(','));
            }
            if (params['locs']) {
                this.selectedLocs.set(params['locs'].split(','));
            }
        });
    }

    categories = signal([
        { name: 'Team Building', count: 12 },
        { name: 'Workshops', count: 15 },
        { name: 'Sports', count: 8 },
        { name: 'Happy Friday', count: 6 },
        { name: 'Cultural', count: 9 },
        { name: 'Wellness', count: 11 },
    ]);

    locations = signal([
        { name: 'Grand Conference Hall', count: 8 },
        { name: 'Training Room A', count: 12 },
        { name: 'Training Room B', count: 10 },
        { name: 'Recreation Lounge', count: 6 },
        { name: 'Virtual Meeting', count: 18 },
        { name: 'Off-site', count: 5 },
    ]);

    selectedCats = signal<string[]>([]);
    selectedLocs = signal<string[]>([]);
    fromDate = signal<Date | null>(null);
    toDate = signal<Date | null>(null);

    applyFilters() {
        this.filterChange.emit({
            categories: this.selectedCats(),
            locations: this.selectedLocs(),
            range: { from: this.fromDate(), to: this.toDate() },
        });
    }

    clearAll() {
        this.selectedCats.set([]);
        this.selectedLocs.set([]);
        this.fromDate.set(null);
        this.toDate.set(null);
        this.applyFilters();
    }
}
