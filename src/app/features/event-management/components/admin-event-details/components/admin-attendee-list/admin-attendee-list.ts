import { Component, signal, computed, inject, OnInit, DestroyRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { SelectButtonModule } from 'primeng/selectbutton';
import { ActivatedRoute } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { tap } from 'rxjs';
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

    public eventId!: number;

    public participants = signal<any[]>([]);
    public searchQuery = signal('');

    public filterStatus = signal('confirmed');
    public filterOptions = [
        { label: 'All', value: 'all' },
        { label: 'Confirmed', value: 'confirmed' },
        { label: 'Waitlisted', value: 'waitlisted' },
        { label: 'Cancelled', value: 'cancelled' },
    ];

    public filteredParticipants = computed(() => {
        const all = this.participants();
        const query = this.searchQuery().toLowerCase();

        if (!query) return all;

        return all.filter(
            (p) =>
                p.userEmail?.toLowerCase().includes(query) ||
                p.firstName?.toLowerCase().includes(query) ||
                p.lastName?.toLowerCase().includes(query)
        );
    });

    ngOnInit(): void {
        this.eventId = Number(this.route.snapshot.paramMap.get('id'));
        this.loadParticipants();
    }

    public onFilterChange() {
        this.loadParticipants();
    }

    public loadParticipants() {
        const status = this.filterStatus();

        this.registrationService
            .getEventParticipants(this.eventId, this.filterStatus(), 1, 300)
            .pipe(
                takeUntilDestroyed(this.destroyRef),
                tap((res) => this.participants.set(res.items))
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
                })
            )
            .subscribe();
    }
}
