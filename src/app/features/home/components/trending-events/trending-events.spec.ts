import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrendingEvents } from './trending-events';

describe('TrendingEvents', () => {
  let component: TrendingEvents;
  let fixture: ComponentFixture<TrendingEvents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrendingEvents]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrendingEvents);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
