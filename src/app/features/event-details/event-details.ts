import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { IEvent } from '../../core/models/event.model';
import { EventHero } from './components/event-hero/event-hero';
import { EventAbout } from './components/event-about/event-about';
import { EventAgenda } from './components/event-agenda/event-agenda';
import { EventOrganizer } from './components/event-organizer/event-organizer';
import { EventFaq } from './components/event-faq/event-faq';
import { EventInformation } from './components/event-information/event-information';
import { EventFeatured } from './components/event-featured/event-featured';
import { EventInfoAside } from './components/event-info-aside/event-info-aside';
import { NeedHelp } from '../../shared/components/need-help/need-help';
import { Event } from '../../core/services/event';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { catchError, EMPTY, switchMap, tap } from 'rxjs';

@Component({
    selector: 'app-event-details',
    imports: [
        CommonModule,
        RouterModule,
        EventHero,
        EventAbout,
        EventAgenda,
        EventOrganizer,
        EventFaq,
        EventInformation,
        EventFeatured,
        EventInfoAside,
        NeedHelp,
    ],
    templateUrl: './event-details.html',
    styleUrl: './event-details.scss',
})
export class EventDetails implements OnInit {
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

    public onRegistrationUpdate(): void {
        const currentId = this.event()?.id;
        if (currentId) {
            this.fetchEvent(currentId).subscribe();
        }
    }

    private fetchEvent(id: number) {
        return this.eventService.getEventById(id).pipe(
            tap((data) => this.event.set(data)),
            catchError((err) => {
                console.error(err);
                return EMPTY;
            })
        );
    }
}
