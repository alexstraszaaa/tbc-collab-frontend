import { Component, computed, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DatePickerModule } from 'primeng/datepicker';
import { SharedModule } from 'primeng/api';
import { Event } from '../../../../core/services/event';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { PrimeNGDateMeta } from '../../../../shared/models/primecalendar.model';

@Component({
    selector: 'app-calendar',
    standalone: true,
    imports: [CommonModule, FormsModule, DatePickerModule, SharedModule],
    templateUrl: './calendar.html',
    styleUrl: './calendar.scss',
})
export class EventCalendar implements OnInit {
    private eventService = inject(Event);
    private destroyRef = inject(DestroyRef);

    public date = signal<Date>(new Date());
    private rawEvents = signal<any[]>([]);

    public eventsMap = computed(() => {
        const map = new Map<string, any[]>();

        this.rawEvents().forEach((event) => {
            const d = new Date(event.startDateTime);
            if (isNaN(d.getTime())) return;
            const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

            const existing = map.get(key) || [];
            map.set(key, [...existing, { ...event, id: event.id || event.eventId }]);
        });

        return map;
    });

    ngOnInit(): void {
        this.eventService
            .getMyEvents()
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((data) => {
                this.rawEvents.set(data);
            });
    }

    public getEventsForDay(day: PrimeNGDateMeta): any[] {
        if (!day) return [];
        const key = `${day.year}-${day.month}-${day.day}`;
        return this.eventsMap().get(key) || [];
    }

    public isToday(date: PrimeNGDateMeta): boolean {
        const today = new Date();
        return (
            date.day === today.getDate() &&
            date.month === today.getMonth() &&
            date.year === today.getFullYear()
        );
    }
}
