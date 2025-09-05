import { Component, OnInit } from '@angular/core';
import { BreakpointObserver } from '@angular/cdk/layout';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent implements OnInit {

  MAX_BREAK: string = '(min-width: 1148px)';
  MEDIUM_LOWER_BREAK: string = '(min-width: 685px)';
  MEDIUM_UPPER_BREAK: string = '(max-width: 1147.98px)';
  MIN_BREAK: string = '(max-width: 684.98px)';

  isDefaultLayout: boolean = false;
  isMediumLayout: boolean = false;
  isMobileLayout: boolean = false;

  year: string = '';

  ngOnInit(): void {
    this.year = new Date().getFullYear().toString();
  }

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
