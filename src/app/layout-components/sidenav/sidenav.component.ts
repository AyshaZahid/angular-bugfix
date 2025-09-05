import { Component, EventEmitter, Output } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sidenav',
  templateUrl: './sidenav.component.html',
  styleUrls: ['./sidenav.component.scss']
})
export class SidenavComponent {

  constructor(private router: Router) {}

  @Output() emitSizenavEventEmitter = new EventEmitter<boolean>();

  emitSidenavEvent(): void {
    this.emitSizenavEventEmitter.emit(true);
  }

  navigateToWheels(): void {
    localStorage.setItem('auth', 'true');
    this.router.navigate(['/wheels']);
    this.emitSizenavEventEmitter.emit(true);
  }

  navigateToTireWidget(): void {
    this.router.navigate(['/home'], {fragment: 'tire-widget'});
    this.emitSizenavEventEmitter.emit(true);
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
