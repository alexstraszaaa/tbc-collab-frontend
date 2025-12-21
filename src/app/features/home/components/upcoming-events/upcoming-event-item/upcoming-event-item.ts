import { Component, input } from '@angular/core';
import { IEvent } from '../../../../../shared/models/event.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-upcoming-event-item',
  imports: [CommonModule],
  templateUrl: './upcoming-event-item.html',
  styleUrl: './upcoming-event-item.scss',
})
export class UpcomingEventItem {
public event = input.required<IEvent>();
}
