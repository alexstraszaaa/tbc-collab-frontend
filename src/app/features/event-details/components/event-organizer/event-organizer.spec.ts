import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EventOrganizer } from './event-organizer';

describe('EventOrganizer', () => {
  let component: EventOrganizer;
  let fixture: ComponentFixture<EventOrganizer>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventOrganizer]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EventOrganizer);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
