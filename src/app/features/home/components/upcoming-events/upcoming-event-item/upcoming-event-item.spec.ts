import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UpcomingEventItem } from './upcoming-event-item';

describe('UpcomingEventItem', () => {
  let component: UpcomingEventItem;
  let fixture: ComponentFixture<UpcomingEventItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UpcomingEventItem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UpcomingEventItem);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
