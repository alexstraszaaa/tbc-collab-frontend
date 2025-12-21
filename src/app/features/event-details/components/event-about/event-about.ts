import { Component, input } from '@angular/core';

@Component({
  selector: 'app-event-about',
  imports: [],
  templateUrl: './event-about.html',
  styleUrl: './event-about.scss',
})
export class EventAbout {
public description = input.required<string>();
}
