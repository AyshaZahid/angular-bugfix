import { Component } from '@angular/core';
import { BreakpointObserver } from '@angular/cdk/layout';

@Component({
  selector: 'app-product-page',
  templateUrl: './product-page.component.html',
  styleUrls: ['./product-page.component.scss']
})
export class ProductPageComponent {
  
  MAX_BREAK: string = '(max-width: 560px)';

  isDefaultLayout: boolean = false;

  constructor(private breakpointObserver: BreakpointObserver) {
    breakpointObserver.observe([
    this.MAX_BREAK, 
    ]).subscribe(result => {
      this.isDefaultLayout = !result.breakpoints[this.MAX_BREAK];
      console.log(this.isDefaultLayout)
    });
  }

}
