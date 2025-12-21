import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EventFeatured } from './event-featured';

describe('EventFeatured', () => {
  let component: EventFeatured;
  let fixture: ComponentFixture<EventFeatured>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventFeatured]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EventFeatured);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
