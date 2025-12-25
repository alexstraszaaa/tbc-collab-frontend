import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NotificationFilters } from './notification-filters';

describe('NotificationFilters', () => {
  let component: NotificationFilters;
  let fixture: ComponentFixture<NotificationFilters>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotificationFilters]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NotificationFilters);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
