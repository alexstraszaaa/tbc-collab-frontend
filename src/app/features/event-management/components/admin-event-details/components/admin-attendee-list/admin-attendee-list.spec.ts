import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminAttendeeList } from './admin-attendee-list';

describe('AdminAttendeeList', () => {
  let component: AdminAttendeeList;
  let fixture: ComponentFixture<AdminAttendeeList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminAttendeeList]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminAttendeeList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
