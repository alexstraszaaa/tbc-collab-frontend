import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminEventSearch } from './admin-event-search';

describe('AdminEventSearch', () => {
  let component: AdminEventSearch;
  let fixture: ComponentFixture<AdminEventSearch>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminEventSearch]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminEventSearch);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
