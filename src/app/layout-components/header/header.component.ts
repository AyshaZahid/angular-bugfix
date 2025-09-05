import { Component, EventEmitter, Output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { BreakpointObserver } from '@angular/cdk/layout';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent {

  MAX_BREAK: string = '(min-width: 970px)';
  MEDIUM_LOWER_BREAK: string = '(min-width: 485px)';
  MEDIUM_UPPER_BREAK: string = '(max-width: 969.98px)';
  MIN_BREAK: string = '(max-width: 484.98px)';

  isDefaultLayout: boolean = false;
  isMediumLayout: boolean = false;
  isMobileLayout: boolean = false;

  @Output() emitSidenav = new EventEmitter<boolean>();

  constructor(public dialog: MatDialog, private breakpointObserver: BreakpointObserver, private router: Router) {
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

  openBookingWindow(): void {
    //const dialogRef = this.dialog.open(BookingIframeComponent);
    window.open("https://book.heygoldie.com/NEXTLVL/checkout", "_blank");
  }

  emitToggle(): void {
    this.emitSidenav.emit(true);
  }

  navigateToWheels(): void {
    localStorage.setItem('auth', 'true');
    this.router.navigate(['/wheels']);
  }

  navigateToTireWidget(): void {
    this.router.navigate(['/home'], {fragment: 'tire-widget'});
  }

  isRouteActive(route: string) {
    const urlTree = this.router.parseUrl(this.router.url);
    return urlTree.root.children['primary'].segments.map(segment => segment.path).join('/') == route;
  }

  isWheelsRouteActive(): boolean {
    return this.router.url === '/wheels';
  }

  isTiresRouteActive(): boolean {
    console.log(this.router.url);
    return this.router.url === '/tires';
  }
}
