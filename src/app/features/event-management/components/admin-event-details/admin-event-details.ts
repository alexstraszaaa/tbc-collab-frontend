import { Component, computed, DestroyRef, inject, input, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TagModule } from 'primeng/tag';
import { ButtonModule } from 'primeng/button';
import { IEvent } from '../../../../core/models/event.model';
import { ActivatedRoute } from '@angular/router';
import { AdminEventSummary } from './components/admin-event-summary/admin-event-summary';
import { AdminAttendeeList } from './components/admin-attendee-list/admin-attendee-list';
import { AdminAttendeeWaitlist } from './components/admin-attendee-waitlist/admin-attendee-waitlist';
import { Event } from '../../../../core/services/event';
import { catchError, EMPTY, pipe, switchMap, takeUntil, tap } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
    selector: 'app-admin-event-details',
    imports: [
        CommonModule,
        TagModule,
        ButtonModule,
        AdminEventSummary,
        AdminAttendeeList,
        AdminAttendeeWaitlist,
    ],
    templateUrl: './admin-event-details.html',
    styleUrl: './admin-event-details.scss',
})
export class AdminEventDetails implements OnInit {
    private route = inject(ActivatedRoute);
    private eventService = inject(Event);
    private destroyRef = inject(DestroyRef);

    public event = signal<IEvent | undefined>(undefined);
    public isLoading = this.eventService.loading;

    ngOnInit(): void {
        this.route.paramMap
            .pipe(
                takeUntilDestroyed(this.destroyRef),
                switchMap((params) => {
                    const id = Number(params.get('id'));
                    return this.eventService.getEventById(id);
                }),
                tap((data) => this.event.set(data)),
                catchError((err) => {
                    console.log(err);
                    return EMPTY;
                })
            )
            .subscribe();
    }

    public goBack(): void {
        window.history.back();
    }
}
