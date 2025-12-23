import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegistrationTrend } from './registration-trend';

describe('RegistrationTrend', () => {
  let component: RegistrationTrend;
  let fixture: ComponentFixture<RegistrationTrend>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegistrationTrend]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegistrationTrend);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
