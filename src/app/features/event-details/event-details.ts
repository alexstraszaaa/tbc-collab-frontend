import { Component, inject, OnInit, signal } from '@angular/core';
import { MOCK_EVENTS } from '../home/components/upcoming-events/upcoming-events';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { IEvent } from '../../shared/models/event.interface';
import { EventHero } from './components/event-hero/event-hero';
import { EventAbout } from './components/event-about/event-about';
import { EventAgenda } from './components/event-agenda/event-agenda';
import { EventOrganizer } from './components/event-organizer/event-organizer';
import { EventFaq } from './components/event-faq/event-faq';
import { EventInformation } from './components/event-information/event-information';
import { EventFeatured } from './components/event-featured/event-featured';
import { EventInfoAside } from './components/event-info-aside/event-info-aside';
import { NeedHelp } from "../../shared/components/need-help/need-help";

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
    NeedHelp
],
    templateUrl: './event-details.html',
    styleUrl: './event-details.scss',
})
export class EventDetails implements OnInit {
    ngOnInit(): void {
        const id = this.route.snapshot.paramMap.get('id');
        const foundEvent = MOCK_EVENTS.find((e) => e.id === id);
        console.log(foundEvent);
        this.event.set(foundEvent);
    }
    private route = inject(ActivatedRoute);
    public event = signal<IEvent | undefined>(undefined);
}
