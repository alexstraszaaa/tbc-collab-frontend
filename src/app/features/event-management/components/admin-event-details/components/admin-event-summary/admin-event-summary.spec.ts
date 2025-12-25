import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminEventSummary } from './admin-event-summary';

describe('AdminEventSummary', () => {
  let component: AdminEventSummary;
  let fixture: ComponentFixture<AdminEventSummary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminEventSummary]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminEventSummary);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
