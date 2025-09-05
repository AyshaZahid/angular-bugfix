import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BookingIframeComponent } from './booking-iframe.component';

describe('BookingIframeComponent', () => {
  let component: BookingIframeComponent;
  let fixture: ComponentFixture<BookingIframeComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [BookingIframeComponent]
    });
    fixture = TestBed.createComponent(BookingIframeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
