import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TopDepartments } from './top-departments';

describe('TopDepartments', () => {
  let component: TopDepartments;
  let fixture: ComponentFixture<TopDepartments>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TopDepartments]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TopDepartments);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
