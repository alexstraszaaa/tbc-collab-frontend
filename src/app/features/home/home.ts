import { Component } from '@angular/core';
import { UpcomingEvents } from './components/upcoming-events/upcoming-events';
import { BrowseCategory } from './components/browse-category/browse-category';
import { TrendingEvents } from './components/trending-events/trending-events';
import { EventCalendar } from './components/calendar/calendar';

@Component({
    selector: 'app-home',
    imports: [UpcomingEvents, BrowseCategory, TrendingEvents, EventCalendar],
    templateUrl: './home.html',
    styleUrl: './home.scss',
})
export class Home {}
