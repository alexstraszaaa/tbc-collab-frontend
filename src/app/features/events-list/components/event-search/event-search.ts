import { CommonModule } from '@angular/common';
import { Component, DestroyRef, inject, output, signal } from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { ActivatedRoute } from '@angular/router';
import { debounceTime, distinctUntilChanged, Subject, tap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
@Component({
    selector: 'app-event-search',
    imports: [CommonModule, InputTextModule, IconFieldModule, InputIconModule, FormsModule],
    templateUrl: './event-search.html',
    styleUrl: './event-search.scss',
})
export class EventSearch {
    public searchChange = output<string>();
    private route = inject(ActivatedRoute);
    private destroyRef = inject(DestroyRef);

    private searchSubject = new Subject<string>();
    public currentSearchValue = signal('');

    constructor() {
        const initialSearch = this.route.snapshot.queryParams['search'] || '';
        this.currentSearchValue.set(initialSearch);

        this.searchSubject
            .pipe(
                debounceTime(400),
                distinctUntilChanged(),
                tap((value) => this.searchChange.emit(value)),
                takeUntilDestroyed(this.destroyRef)
            )
            .subscribe();
    }

    onModelChange(value: string) {
        this.searchSubject.next(value);
    }
}
