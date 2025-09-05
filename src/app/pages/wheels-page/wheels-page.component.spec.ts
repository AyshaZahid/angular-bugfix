import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WheelsPageComponent } from './wheels-page.component';

describe('WheelsPageComponent', () => {
  let component: WheelsPageComponent;
  let fixture: ComponentFixture<WheelsPageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [WheelsPageComponent]
    });
    fixture = TestBed.createComponent(WheelsPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
