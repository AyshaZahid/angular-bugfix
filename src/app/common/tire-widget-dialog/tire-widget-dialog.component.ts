import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

export interface Offer {
  offerId: string;
}

@Component({
  selector: 'app-tire-widget-dialog',
  templateUrl: './tire-widget-dialog.component.html',
  styleUrls: ['./tire-widget-dialog.component.scss']
})
export class TireWidgetDialogComponent implements OnInit {

  constructor(
    public dialogRef: MatDialogRef<TireWidgetDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: Offer,
  ) {}

  ngOnInit(): void {

  }

  close(): void {
    this.dialogRef.close();
  }

}
