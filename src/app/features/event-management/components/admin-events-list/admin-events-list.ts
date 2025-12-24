import { CommonModule } from '@angular/common';
import { Component, DestroyRef, effect, inject, OnInit, signal, ViewChild } from '@angular/core';
import { ButtonModule } from 'primeng/button';
import { ProgressBarModule } from 'primeng/progressbar';
import { TagModule } from 'primeng/tag';
import { Table, TableModule } from 'primeng/table';
import { IEvent } from '../../../../core/models/event.model';
import { AdminEventSearch } from './admin-event-search/admin-event-search';
import { IEventSearchParams } from './admin-event-search/models/event-search.model';
import { RouterLink } from '@angular/router';
import { Event } from '../../../../core/services/event';
import { forkJoin, tap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ImageBackend } from '../../../../shared/services/image';
@Component({
    selector: 'app-admin-events-list',
    imports: [
        CommonModule,
        TableModule,
        ButtonModule,
        TagModule,
        ProgressBarModule,
        AdminEventSearch,
        RouterLink,
    ],
    templateUrl: './admin-events-list.html',
    styleUrl: './admin-events-list.scss',
})
export class AdminEventsList implements OnInit {
    @ViewChild('dt') dt: Table | undefined;

    private eventService = inject(Event);
    private destroyRef = inject(DestroyRef);
    private imageService = inject(ImageBackend);

    public events = signal<IEvent[]>([]);
    public totalItems = signal(0);
    public pageSize = signal(10);
    public currentPage = signal(1);

    public selectedEvents = signal<IEvent[]>([]);
    public isLoading = this.eventService.loading;

    public currentSearchParams = signal<IEventSearchParams>({});
    public currentFilters = signal<IEventSearchParams>({});

    public isImageUploading = signal(false);

    constructor() {
        effect(() => {
            console.log(this.events());
        });
    }

    ngOnInit(): void {
        this.loadEvents(this.currentPage(), this.pageSize());
    }

    private loadEvents(
        page: number,
        size: number,
        params: IEventSearchParams = this.currentFilters()
    ): void {
        this.eventService
            .getAdminPagedEvents(page, size, params)
            .pipe(
                takeUntilDestroyed(this.destroyRef),
                tap((response) => {
                    this.events.set(response.events);
                    this.totalItems.set(response.totalItems);
                })
            )
            .subscribe();
    }
    public onPageChange(event: any): void {
        const page = event.first / event.rows + 1;
        this.pageSize.set(event.rows);
        this.currentPage.set(page);

        this.loadEvents(page, event.rows, this.currentFilters());
    }

    public exportCSV() {
        if (!this.dt) return;

        this.dt.columns = [
            { field: 'title', header: 'Event Title' },
            { field: 'startDateTime', header: 'Start Date' },
            { field: 'location.venueName', header: 'Location' },
            { field: 'eventTypeName', header: 'Category' },
        ];

        const selected = this.selectedEvents();

        if (selected && selected.length > 0) {
            this.dt.exportCSV({ selectionOnly: true });
        } else {
            this.dt.exportCSV();
        }
    }

    public getCapacityValue(event: IEvent): number {
        const max = event.capacitySettings?.maxCapacity ?? event.maxCapacity ?? 0;
        const confirmed = event.confirmedCount;

        if (!max || max === 0) return 0;

        const percentage = Math.round((confirmed / max) * 100);

        return percentage > 100 ? 100 : percentage;
    }

    public deleteEvent(id: number) {
        this.eventService
            .deleteEventById(id)
            .pipe(
                takeUntilDestroyed(this.destroyRef),
                tap(() => {
                    this.events.update((prev) => prev.filter((e) => e.eventId !== id));
                    this.totalItems.update((val) => val - 1);
                })
            )
            .subscribe();
    }

    public onSearchChanged(params: IEventSearchParams) {
        this.currentFilters.set(params);
        this.currentPage.set(1);

        if (this.dt) {
            this.dt.first = 0;
        }

        this.loadEvents(1, this.pageSize(), params);
    }

    public deleteSelectedEvents(): void {
        const selected = this.selectedEvents();
        if (selected.length === 0) return;

        const deleteRequests = selected.map((event) =>
            this.eventService.deleteEventById(event.eventId)
        );

        forkJoin(deleteRequests)
            .pipe(
                takeUntilDestroyed(this.destroyRef),
                tap(() => {
                    const deletedIds = selected.map((s) => s.eventId);

                    this.events.update((prev) =>
                        prev.filter((e) => !deletedIds.includes(e.eventId))
                    );

                    this.totalItems.update((val) => val - deletedIds.length);

                    this.selectedEvents.set([]);
                })
            )
            .subscribe();
    }

    public onImageSelect(event: any): void {
        const file = event.files[0];
        if (!file) return;

        this.isImageUploading.set(true);

        this.imageService.uploadImage(file).subscribe({
            next: (response: any) => {
                // Adjust 'response.url' based on your actual API response structure
                // If the API returns just the string directly, use 'response'
                const imageUrl = response.url || response;

                // 1. Update the Form Control (so it gets sent in the final payload)
                this.eventForm.patchValue({ imageUrl: imageUrl });

                // 2. Update the Preview Signal (so the user sees the image)
                this.imagePreview.set(imageUrl);

                this.isImageUploading.set(false);
            },
            error: (err: HttpErrorResponse) => {
                console.error('Image upload failed', err);
                this.isImageUploading.set(false);
                // Optional: Add a toast message here
            },
        });
    }
}
