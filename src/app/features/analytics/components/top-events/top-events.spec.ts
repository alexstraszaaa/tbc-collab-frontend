import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopEvents } from './top-events';

describe('TopEvents', () => {
  let component: TopEvents;
  let fixture: ComponentFixture<TopEvents>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopEvents]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopEvents);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
