import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-orange-button',
  styleUrls: ['./orange-button.component.scss'],
  template: `
  <button (click)="clicked()" [ngClass]="{ 'orange': !isOutline, 'outline': isOutline, 'full': fullWidth }">{{ buttonText }}</button>
  `
})
export class OrangeButtonComponent {

  @Input() buttonText: string = '';
  @Input() isOutline: boolean = false;
  @Input() fullWidth: boolean = false;
  @Output() clickedEvent = new EventEmitter<boolean>();

  clicked(): void {
    this.clickedEvent.emit(true);
  }
}
