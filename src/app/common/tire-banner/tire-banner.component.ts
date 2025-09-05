import { BreakpointObserver } from '@angular/cdk/layout';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tire-banner',
  templateUrl: './tire-banner.component.html',
  styleUrls: ['./tire-banner.component.scss']
})
export class TireBannerComponent {

  MAX_BREAK: string = '(min-width: 1250px)';
  MEDIUM_LOWER_BREAK: string = '(min-width: 762px)';
  MEDIUM_UPPER_BREAK: string = '(max-width: 1249.98px)';
  MIN_BREAK: string = '(max-width: 761.98px)';

  isDefaultLayout: boolean = false;
  isMediumLayout: boolean = false;
  isMobileLayout: boolean = false;

  constructor(private router: Router, private breakpointObserver: BreakpointObserver) {
    breakpointObserver.observe([
      this.MAX_BREAK, 
      this.MEDIUM_LOWER_BREAK,
      this.MEDIUM_UPPER_BREAK,
      this.MIN_BREAK,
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

  openTiresPage(): void {
    this.router.navigate(['/home'], {fragment: 'tire-widget'});
  }

  openWheelsPage(): void {
    localStorage.setItem('auth', 'true');
    this.router.navigate(['/wheels']);
  }

}
