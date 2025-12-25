import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TrendingEventItem } from './trending-event-item';

describe('TrendingEventItem', () => {
  let component: TrendingEventItem;
  let fixture: ComponentFixture<TrendingEventItem>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TrendingEventItem]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TrendingEventItem);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
