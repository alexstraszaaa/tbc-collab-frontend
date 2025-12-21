import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DatePickerModule } from 'primeng/datepicker';
import { SharedModule } from 'primeng/api';

interface CalendarEvent {
    date: string;
    title: string;
    type: 'registered' | 'waitlisted';
}

@Component({
    selector: 'app-calendar',
    standalone: true,
    imports: [CommonModule, FormsModule, DatePickerModule, SharedModule],
    templateUrl: './calendar.html',
    styleUrl: './calendar.scss',
})
export class EventCalendar {
    date = signal<Date>(new Date());

    events = signal<CalendarEvent[]>([
        { date: '2025-12-20', title: 'Team Picnic', type: 'registered' },
        { date: '2025-12-22', title: 'Tech Talk', type: 'waitlisted' },
        { date: '2025-12-25', title: 'Office Party', type: 'registered' },
    ]);

    getEventsForDay(day: any): CalendarEvent[] {
        const dateStr = new Date(day.year, day.month, day.day).toDateString();
        return this.events().filter((e) => new Date(e.date).toDateString() === dateStr);
    }

    isToday(date: any): boolean {
        const today = new Date();
        return (
            date.day === today.getDate() &&
            date.month === today.getMonth() &&
            date.year === today.getFullYear()
        );
    }
}
