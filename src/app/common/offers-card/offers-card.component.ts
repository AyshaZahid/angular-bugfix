import { Component, Input } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { OffersDetail } from 'src/app/data/objects';
import { TireWidgetDialogComponent } from '../tire-widget-dialog/tire-widget-dialog.component';
import { Overlay } from '@angular/cdk/overlay';
import { BreakpointObserver } from '@angular/cdk/layout';

@Component({
  selector: 'app-offers-card',
  templateUrl: './offers-card.component.html',
  styleUrls: ['./offers-card.component.scss']
})
export class OffersCardComponent {

  @Input()
  cardInfo!: OffersDetail;

  MAX_BREAK: string = '(max-width: 465px)';

  isDefaultLayout: boolean = false;

  constructor(public dialog: MatDialog, public overlay: Overlay, private breakpointObserver: BreakpointObserver) {
    breakpointObserver.observe([
      this.MAX_BREAK, 
      ]).subscribe(result => {
        this.isDefaultLayout = result.breakpoints[this.MAX_BREAK];
      });
  }

  public toDateString(start_date: string, end_date: string): string {
    let start_date_object = new Date(start_date);
    let end_date_object = new Date(end_date);
    let start_month = start_date_object.toLocaleString('en-US', { month: 'short', timeZone: 'UTC'});
    let start_day = start_date_object.getUTCDate();
    let end_month = end_date_object.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' });
    let end_day = end_date_object.getUTCDate();
    let end_year = end_date_object.getUTCFullYear();
    return `${start_month} ${start_day} - ${end_month} ${end_day}, ${end_year}`
  }

  openWidget(): void {
    const dialogRef = this.dialog.open(TireWidgetDialogComponent, {
      data: {offerId: this.cardInfo.id},
    });
  }

}
