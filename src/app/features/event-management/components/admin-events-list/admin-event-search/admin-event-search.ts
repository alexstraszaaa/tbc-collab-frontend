import { Component, output, signal, inject, DestroyRef, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Subject, debounceTime, distinctUntilChanged, tap } from 'rxjs';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { IEventSearchParams } from './models/event-search.model';
import { Event } from '../../../../../core/services/event';

@Component({
    selector: 'app-admin-event-search',
    imports: [
        CommonModule,
        FormsModule,
        IconFieldModule,
        InputIconModule,
        InputTextModule,
        SelectModule,
    ],
    templateUrl: './admin-event-search.html',
    styleUrl: './admin-event-search.scss',
})
export class AdminEventSearch implements OnInit {
    private destroyRef = inject(DestroyRef);
    searchChange = output<IEventSearchParams>();

    private searchSubject = new Subject<string>();
    private eventService = inject(Event);

    ngOnInit(): void {
        this.eventService
            .getCategories()
            .pipe(
                takeUntilDestroyed(this.destroyRef),
                tap((data) => {
                    const mappedCategories = data.map((cat) => ({
                        label: cat.name,
                        value: cat.name,
                    }));
                    this.categoryOptions.set([
                        { label: 'All Categories', value: null },
                        ...mappedCategories,
                    ]);
                })
            )
            .subscribe();
    }

    query = signal('');
    selectedStatus = signal(null);
    selectedCategory = signal(null);
    selectedSort = signal(null);

    statusOptions = [
        { label: 'All Status', value: null },
        { label: 'Upcoming', value: 'upcoming' },
        { label: 'Past', value: 'past' },
    ];

    categoryOptions = signal<{ label: string; value: string | null }[]>([
        { label: 'All Categories', value: null },
    ]);

    sortOptions = [
        { label: 'Date (Newest)', value: 'date_desc' },
        { label: 'Date (Oldest)', value: 'date_asc' },
        { label: 'Title (A-Z)', value: 'title_asc' },
    ];

    constructor() {
        this.searchSubject
            .pipe(debounceTime(400), distinctUntilChanged(), takeUntilDestroyed(this.destroyRef))
            .subscribe(() => this.emitSearch());
    }

    onQueryInput(val: string) {
        this.query.set(val);
        this.searchSubject.next(val);
    }

    emitSearch() {
        this.searchChange.emit({
            searchKeyword: this.query(),
            status: this.selectedStatus(),
            category: this.selectedCategory(),
            sort: this.selectedSort(),
        });
    }
}
