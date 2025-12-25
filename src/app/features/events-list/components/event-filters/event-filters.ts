import { Component, DestroyRef, inject, OnInit, output, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CheckboxModule } from 'primeng/checkbox';
import { ButtonModule } from 'primeng/button';
import { DatePickerModule } from 'primeng/datepicker';
import { ActivatedRoute } from '@angular/router';
import { tap } from 'rxjs';
import { Event } from '../../../../core/services/event';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
@Component({
    selector: 'app-event-filters',
    standalone: true,
    imports: [CommonModule, FormsModule, CheckboxModule, DatePickerModule, ButtonModule],
    templateUrl: './event-filters.html',
    styleUrl: './event-filters.scss',
})
export class EventFilters implements OnInit {
    public filterChange = output<any>();
    private destroyRef = inject(DestroyRef);

    private eventService = inject(Event);
    private route = inject(ActivatedRoute);

    categories = signal<{ name: string; count?: number }[]>([]);

    selectedCats = signal<string[]>([]);
    fromDate = signal<Date | null>(null);
    toDate = signal<Date | null>(null);

    ngOnInit(): void {
        // console.log('EventFilters Initialized');
        this.eventService
            .getCategories()
            .pipe(
                takeUntilDestroyed(this.destroyRef),
                tap((data) => {
                    this.categories.set(data.map((c) => ({ name: c.name, count: 0 })));
                })
            )
            .subscribe();

        this.route.queryParams
            .pipe(
                takeUntilDestroyed(this.destroyRef),
                tap((params) => {
                    if (params['cats']) {
                        // console.log(params, `_______________________`)
                        this.selectedCats.set(params['cats'].split(','));
                    }
                })
            )
            .subscribe();
    }

    applyFilters() {
        const filterData = {
            categories: this.selectedCats(),
            fromDate: this.fromDate(),
            toDate: this.toDate(),
        };

        console.log('Apply Filters Clicked. Data:', filterData);
        this.filterChange.emit(filterData);
    }

    clearAll() {
        this.selectedCats.set([]);
        this.fromDate.set(null);
        this.toDate.set(null);
        this.applyFilters();
    }
}
