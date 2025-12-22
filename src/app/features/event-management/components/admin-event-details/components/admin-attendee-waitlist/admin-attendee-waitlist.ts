import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { IWaitlistParticipant, MOCK_WAITLIST } from '../../models/waitlist.model';

@Component({
    selector: 'app-admin-attendee-waitlist',
    imports: [CommonModule, TableModule, ButtonModule, TagModule],
    templateUrl: './admin-attendee-waitlist.html',
    styleUrl: './admin-attendee-waitlist.scss',
})
export class AdminAttendeeWaitlist {
    public waitlist = signal<IWaitlistParticipant[]>(MOCK_WAITLIST);

    public promoteUser(id: string): void {
        this.waitlist.update((list) => list.filter((u) => u.id !== id));
    }

    public removeUser(id: string): void {
        this.waitlist.update((list) => list.filter((u) => u.id !== id));
    }
}
