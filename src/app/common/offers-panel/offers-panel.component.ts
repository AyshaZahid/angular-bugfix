import { Component, OnInit } from '@angular/core';
import { TireConnectSerive } from 'src/app/@service/tire-connect.service';
import { Offers, OffersDetail } from 'src/app/data/objects';
import { BreakpointObserver } from '@angular/cdk/layout';
import { Router } from '@angular/router';

@Component({
  selector: 'app-offers-panel',
  templateUrl: './offers-panel.component.html',
  styleUrls: ['./offers-panel.component.scss']
})
export class OffersPanelComponent implements OnInit {

  offers: OffersDetail[] = [];
  shownOffers: OffersDetail[] = [];
  loading: boolean = true;
  sliceAmount: number = 1;

  MAX_BREAK: string = '(min-width: 1310px)';
  MEDIUM_LOWER_BREAK: string = '(min-width: 872px)';
  MEDIUM_UPPER_BREAK: string = '(max-width: 1309.98px)';
  MIN_BREAK: string = '(max-width: 871.98px)';

  isDefaultLayout: boolean = false;
  isMediumLayout: boolean = false;
  isMobileLayout: boolean = false;

  constructor(private router: Router, private tcService: TireConnectSerive, private breakpointObserver: BreakpointObserver) {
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
          this.sliceAmount = 3;
          this.shownOffers = this.offers.slice(0, this.sliceAmount);
        }
        else if(result.breakpoints[this.MEDIUM_LOWER_BREAK] && result.breakpoints[this.MEDIUM_UPPER_BREAK]){
          this.isDefaultLayout = false;
          this.isMediumLayout = true;
          this.isMobileLayout = false;
          this.sliceAmount = 4;
          this.shownOffers = this.offers.slice(0, this.sliceAmount);
        }
        else if(result.breakpoints[this.MIN_BREAK]){
          this.isDefaultLayout = false;
          this.isMediumLayout = false;
          this.isMobileLayout = true;
          this.sliceAmount = 3;
          this.shownOffers = this.offers.slice(0, this.sliceAmount);
        }
      });
  }

  ngOnInit(): void {
    this.offers = [];
    this.tcService.getOffers().subscribe((offers: Offers) => {
      this.loading = false;
      if(offers.notice == 'Success'){
        this.offers = offers.data.offers;
        this.shownOffers = this.offers.slice(0, this.sliceAmount);
      }
    });
  }

  showAllOffers(): void {
    this.shownOffers = this.offers;
  }

  hideOffers(): void {
    this.shownOffers = this.offers.slice(0, this.sliceAmount);
    this.router.navigate(['/home'], {fragment: 'offers'});
  }

}
