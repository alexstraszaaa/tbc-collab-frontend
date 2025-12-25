import { Component, DestroyRef, inject, input, output } from '@angular/core';
import { IEvent } from '../../../../core/models/event.model';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { Registration } from '../../../../core/services/registration';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { tap } from 'rxjs';
@Component({
    selector: 'app-event-information',
    imports: [CommonModule, ButtonModule],
    templateUrl: './event-information.html',
    styleUrl: './event-information.scss',
})
export class EventInformation {
    private registrationService = inject(Registration);
    private destroyRef = inject(DestroyRef);

    public event = input.required<IEvent>();
    public registered = output<void>();

    ngOnInit() {
        console.log(this.event());
    }

    public onRegister(): void {
        const eventId = this.event()?.id;

        if (!eventId) {
            return;
        }

        this.registrationService
            .registerForEvent(eventId)
            .pipe(
                takeUntilDestroyed(this.destroyRef),
                tap(() => this.registered.emit())
            )
            .subscribe();
    }

    onCancelRegistration() {
        const registrationId = this.event().myRegistrationId;

        if (!registrationId) {
            console.error('User is not registered or ID not present');
            return;
        }

        this.registrationService
            .deleteRegistration(registrationId)
            .pipe(
                takeUntilDestroyed(this.destroyRef),
                tap(() => this.registered.emit())
            )
            .subscribe();
    }
}
