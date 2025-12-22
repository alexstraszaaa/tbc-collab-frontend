import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminAttendeeWaitlist } from './admin-attendee-waitlist';

describe('AdminAttendeeWaitlist', () => {
  let component: AdminAttendeeWaitlist;
  let fixture: ComponentFixture<AdminAttendeeWaitlist>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminAttendeeWaitlist]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminAttendeeWaitlist);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
