import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TireWidgetComponent } from './tire-widget.component';

describe('TireWidgetComponent', () => {
  let component: TireWidgetComponent;
  let fixture: ComponentFixture<TireWidgetComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TireWidgetComponent]
    });
    fixture = TestBed.createComponent(TireWidgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
