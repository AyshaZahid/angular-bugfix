import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TireBannerComponent } from './tire-banner.component';

describe('TireBannerComponent', () => {
  let component: TireBannerComponent;
  let fixture: ComponentFixture<TireBannerComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TireBannerComponent]
    });
    fixture = TestBed.createComponent(TireBannerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
