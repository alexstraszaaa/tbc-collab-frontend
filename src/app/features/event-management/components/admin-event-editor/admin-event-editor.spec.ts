import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminEventEditor } from './admin-event-editor';

describe('AdminEventEditor', () => {
  let component: AdminEventEditor;
  let fixture: ComponentFixture<AdminEventEditor>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminEventEditor]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AdminEventEditor);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
