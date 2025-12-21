import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EventHero } from './event-hero';

describe('EventHero', () => {
  let component: EventHero;
  let fixture: ComponentFixture<EventHero>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventHero]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EventHero);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
