import { AfterViewInit, Component, ElementRef, Renderer2 } from '@angular/core';

@Component({
  selector: 'app-offers-page',
  templateUrl: './offers-page.component.html',
  styleUrls: ['./offers-page.component.scss']
})
export class OffersPageComponent implements AfterViewInit {

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngAfterViewInit() {
    const script1 = this.renderer.createElement('script');
    script1.type = 'text/javascript';
    script1.src = '../../../assets/javascript/offers-widget-setup.js';
    this.renderer.appendChild(this.el.nativeElement, script1);
  }

}
