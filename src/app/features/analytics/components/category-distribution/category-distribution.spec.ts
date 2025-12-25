import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategoryDistribution } from './category-distribution';

describe('CategoryDistribution', () => {
  let component: CategoryDistribution;
  let fixture: ComponentFixture<CategoryDistribution>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoryDistribution]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CategoryDistribution);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
