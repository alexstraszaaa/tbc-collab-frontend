import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EventFaq } from './event-faq';

describe('EventFaq', () => {
  let component: EventFaq;
  let fixture: ComponentFixture<EventFaq>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EventFaq]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EventFaq);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
