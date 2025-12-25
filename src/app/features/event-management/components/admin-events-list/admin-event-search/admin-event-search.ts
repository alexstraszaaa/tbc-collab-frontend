import { Component, output, signal, inject, DestroyRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Subject, debounceTime, distinctUntilChanged } from 'rxjs';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { IEventSearchParams } from './models/event-search.model';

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
export class AdminEventSearch {
    private destroyRef = inject(DestroyRef);
    searchChange = output<IEventSearchParams>();

    private searchSubject = new Subject<string>();

    query = signal('');
    selectedStatus = signal(null);
    selectedCategory = signal(null);
    selectedSort = signal(null);

    statusOptions = [
        { label: 'All Status', value: null },
        { label: 'Upcoming', value: 'upcoming' },
        { label: 'Past', value: 'past' },
    ];

    categoryOptions = [
        { label: 'All Categories', value: null },
        { label: 'Workshop', value: 'workshop' },
        { label: 'Seminar', value: 'seminar' },
    ];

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
