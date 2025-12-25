import { Component, signal, computed, inject, OnInit, DestroyRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableLazyLoadEvent, TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { SelectButtonModule } from 'primeng/selectbutton';
import { IParticipant } from '../../../../../../shared/models/participant.model';
import { Event } from '../../../../../../core/services/event';
import { ActivatedRoute } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { finalize, tap } from 'rxjs';
import { Registration } from '../../../../../../core/services/registration';

@Component({
    selector: 'app-admin-attendee-list',
    imports: [
        CommonModule,
        TableModule,
        InputTextModule,
        ButtonModule,
        TagModule,
        FormsModule,
        IconFieldModule,
        InputIconModule,
        SelectButtonModule,
    ],
    templateUrl: './admin-attendee-list.html',
    styleUrl: './admin-attendee-list.scss',
})
export class AdminAttendeeList implements OnInit {
    private registrationService = inject(Registration);
    private route = inject(ActivatedRoute);
    private destroyRef = inject(DestroyRef);

    public participants = signal<any[]>([]);
    public totalRecords = signal(0);
    public loading = signal(false);

    public filterStatus = signal('confirmed');
    public searchQuery = signal('');
    private eventId!: number;

    public filterOptions = [
        { label: 'Confirmed', value: 'confirmed' },
        { label: 'Waitlisted', value: 'waitlisted' },
        { label: 'Cancelled', value: 'cancelled' },
    ];

    ngOnInit(): void {
        this.eventId = Number(this.route.snapshot.paramMap.get('id'));
    }

    public loadParticipants(event?: TableLazyLoadEvent) {
        const page = event ? Math.floor((event.first ?? 0) / (event.rows ?? 10)) + 1 : 1;
        const size = event?.rows ?? 10;

        const status = this.filterStatus();
        console.log(status);

        this.registrationService
            .getEventParticipants(this.eventId, status, page, size)
            .pipe(
                takeUntilDestroyed(this.destroyRef),
                tap((res) => {
                    this.participants.set(res.items);
                    this.totalRecords.set(res.total);
                })
            )
            .subscribe();
    }
    public deleteParticipant(registrationId: number) {
        this.registrationService
            .deleteRegistration(registrationId)
            .pipe(
                takeUntilDestroyed(this.destroyRef),
                tap(() => {
                    this.participants.update((prev) =>
                        prev.filter((p) => p.registrationId !== registrationId)
                    );
                    this.totalRecords.update((total) => total - 1);
                })
            )
            .subscribe();
    }

    public onFilterChange() {
        this.loadParticipants();
    }
}
