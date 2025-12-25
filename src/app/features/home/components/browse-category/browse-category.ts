import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { CategoryItem } from './category-item/category-item';
import { ICategory } from '../../../../shared/models/category.model';
import { Event } from '../../../../core/services/event';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { catchError, EMPTY, tap } from 'rxjs';

@Component({
    selector: 'app-browse-category',
    imports: [CategoryItem],
    templateUrl: './browse-category.html',
    styleUrl: './browse-category.scss',
})
export class BrowseCategory implements OnInit {
    private eventService = inject(Event);
    private destroyRef = inject(DestroyRef);
    public categories = signal<ICategory[]>([]);

    ngOnInit(): void {
        this.fetchCategories();
    }

    private fetchCategories(): void {
        this.eventService
            .getCategories()
            .pipe(
                takeUntilDestroyed(this.destroyRef),
                tap((data) => {
                    this.categories.set(data);
                }),
                catchError((err) => {
                    console.error('There was error', err);
                    return EMPTY;
                })
            )
            .subscribe();
    }
}
