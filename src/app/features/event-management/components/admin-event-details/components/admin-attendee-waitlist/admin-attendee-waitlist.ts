import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { Registration } from '../../../../../../core/services/registration';
import { ActivatedRoute } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { tap } from 'rxjs';

@Component({
    selector: 'app-admin-attendee-waitlist',
    imports: [CommonModule, TableModule, ButtonModule, TagModule],
    templateUrl: './admin-attendee-waitlist.html',
    styleUrl: './admin-attendee-waitlist.scss',
})
export class AdminAttendeeWaitlist implements OnInit {
    private registrationService = inject(Registration);
    private route = inject(ActivatedRoute);
    private destroyRef = inject(DestroyRef);

    public waitlist = signal<any[]>([]);
    public loading = signal(false);
    private eventId!: number;

    ngOnInit(): void {
        let idParam = this.route.snapshot.paramMap.get('id');

        if (!idParam) {
            const idParam =
                this.route.snapshot.paramMap.get('id') ??
                this.route.parent?.snapshot.paramMap.get('id') ??
                '';
        }


        this.eventId = Number(idParam);

        if (this.eventId && !isNaN(this.eventId)) {
            this.fetchWaitlist();
        } else {
            console.error('Unexpected eror!');
        }
    }

    public fetchWaitlist(): void {
        this.registrationService
            .getEventParticipants(this.eventId, 'waitlisted', 1, 50)
            .pipe(
                takeUntilDestroyed(this.destroyRef),
                tap((res) => this.waitlist.set(res.items))
            )
            .subscribe();
    }

    public removeUser(registrationId: number): void {
        this.registrationService
            .deleteRegistration(registrationId)
            .pipe(
                takeUntilDestroyed(this.destroyRef),
                tap(() => this.fetchWaitlist())
            )
            .subscribe();
    }

    public promoteUser(registrationId: number): void {
        this.registrationService
            .promoteUser(registrationId)
            .pipe(
                takeUntilDestroyed(this.destroyRef),
                tap(() => this.fetchWaitlist())
            )
            .subscribe();
    }
}
