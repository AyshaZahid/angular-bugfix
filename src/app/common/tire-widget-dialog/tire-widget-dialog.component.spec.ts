import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TireWidgetDialogComponent } from './tire-widget-dialog.component';

describe('TireWidgetDialogComponent', () => {
  let component: TireWidgetDialogComponent;
  let fixture: ComponentFixture<TireWidgetDialogComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TireWidgetDialogComponent]
    });
    fixture = TestBed.createComponent(TireWidgetDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
