import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TableModule } from 'primeng/table';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { SelectButtonModule } from 'primeng/selectbutton';
import { IParticipant, MOCK_PARTICIPANTS } from '../../models/participant.model';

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
export class AdminAttendeeList {
    public participants = signal<IParticipant[]>(MOCK_PARTICIPANTS);
    public searchQuery = signal('');
    public filterStatus = signal('All');

    public filterOptions = [
        { label: 'All Participants', value: 'All' },
        { label: 'Registered', value: 'Confirmed' },
        { label: 'Waitlist', value: 'Waitlisted' },
    ];

    public filteredParticipants = computed(() => {
        return this.participants().filter((p) => {
            const matchesSearch =
                p.name.toLowerCase().includes(this.searchQuery().toLowerCase()) ||
                p.email.toLowerCase().includes(this.searchQuery().toLowerCase());
            const matchesFilter = this.filterStatus() === 'All' || p.status === this.filterStatus();
            return matchesSearch && matchesFilter;
        });
    });

    public deleteParticipant(id: string) {
        this.participants.update((prev) => prev.filter((p) => p.id !== id));
    }
}
