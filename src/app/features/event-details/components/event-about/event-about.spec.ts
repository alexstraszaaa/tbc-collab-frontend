import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EventAbout } from './event-about';

describe('EventAbout', () => {
  let component: EventAbout;
  let fixture: ComponentFixture<EventAbout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventAbout]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EventAbout);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
