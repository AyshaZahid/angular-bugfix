import { Component } from '@angular/core';
import { BreakpointObserver } from '@angular/cdk/layout';

@Component({
  selector: 'app-services-section',
  templateUrl: './services-section.component.html',
  styleUrls: ['./services-section.component.scss']
})
export class ServicesSectionComponent {

  MAX_BREAK: string = '(min-width: 1170px)';
  MEDIUM_LOWER_BREAK: string = '(min-width: 855px)';
  MEDIUM_UPPER_BREAK: string = '(max-width: 1169.98px)';
  MIN_BREAK: string = '(max-width: 854.98px)';

  isDefaultLayout: boolean = false;
  isMediumLayout: boolean = false;
  isMobileLayout: boolean = false;

  constructor(private breakpointObserver: BreakpointObserver) {
    breakpointObserver.observe([
    this.MAX_BREAK, 
    this.MEDIUM_LOWER_BREAK,
    this.MEDIUM_UPPER_BREAK,
    this.MIN_BREAK
    ]).subscribe(result => {
      if(result.breakpoints[this.MAX_BREAK]){
        this.isDefaultLayout = true;
        this.isMediumLayout = false;
        this.isMobileLayout = false;
      }
      else if(result.breakpoints[this.MEDIUM_LOWER_BREAK] && result.breakpoints[this.MEDIUM_UPPER_BREAK]){
        this.isDefaultLayout = false;
        this.isMediumLayout = true;
        this.isMobileLayout = false;
      }
      else if(result.breakpoints[this.MIN_BREAK]){
        this.isDefaultLayout = false;
        this.isMediumLayout = false;
        this.isMobileLayout = true;
      }
    });
  }

}
