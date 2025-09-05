import { Component, ElementRef, Renderer2, AfterViewInit, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-tires-page',
  templateUrl: './tires-page.component.html',
  styleUrls: ['./tires-page.component.scss']
})
export class TiresPageComponent implements AfterViewInit, OnInit {

  private year: string = '';
  private make: string = '';
  private model: string = '';
  private trim: string = '';
  private car_tire_id: string = '';

  private width: string = '';
	private height: string = '';
	private rim: string = '';
	private load_index: string = '';
	private speed_rating: string = '';

  private width_f: string = '';
  private height_f: string = '';
  private rim_f: string = '';
  private width_r: string = '';
  private height_r: string = '';
  private rim_r: string = '';

  private search_by: string = '';
  private season_id: string = '';
  private offer_id: string = '';

  constructor(private el: ElementRef, private renderer: Renderer2, private route: ActivatedRoute, private router: Router) {}

  ngOnInit() {
    this.route.queryParams
      .subscribe(params => {
        this.year = params['year'];
        this.make = params['make'];
        this.model = params['model'];
        this.trim = params['trim'];
        this.car_tire_id = params['car_tire_id'];

        this.width = params['width'];
        this.height = params['height'];
        this.rim = params['rim'];
        this.load_index = params['load_index'];
        this.speed_rating = params['speed_rating'];

        this.width_f = params['width_f'];
        this.height_f = params['height_f'];
        this.rim_f = params['rim_f'];
        this.width_r = params['width_r'];
        this.height_r = params['height_r'];
        this.rim_r = params['rim_r'];

        this.season_id = params['season_id'];
        this.search_by = params['search_by'];
        this.offer_id = params['offer_id'];
      }
    );
  }

  ngAfterViewInit() {
    // Create and append a script element for the second script
    const script2 = this.renderer.createElement('script');
    script2.type = 'text/javascript';
    if(this.search_by == 'vehicle') {
      script2.text = `
      TCWidget.init({
        apikey: '2f7589c35dd51428fc5d33de32dedb22', // Replace with your actual API key
        container: 'tireconnect'
      }).then(function (widget) {
        widget.searchByVehicle({
            year: '${this.year}',
            make: '${this.make}',
            model: '${this.model}',
            trim: '${this.trim}',
            car_tire_id: '${this.car_tire_id}',
            season_id: '${this.season_id}'${this.offer_id != '' ? `,filters: {offers: ${this.offer_id}}` : ''}
        });
      });
      `;
    } else if(this.search_by == 'size') {
      script2.text = `
      TCWidget.init({
        apikey: '2f7589c35dd51428fc5d33de32dedb22', // Replace with your actual API key
        container: 'tireconnect'
      }).then(function (widget) {
        widget.searchBySize({
            width: '${this.width}',
            height: '${this.height}',
            rim: '${this.rim}',
            season_id: '${this.season_id}',
            load_index: '${this.load_index}',
            speed_rating: '${this.speed_rating}'${this.offer_id != '' ? `,filters: {offers: ${this.offer_id}}` : ''}
        });
      });
      `;
    } else if(this.search_by == 'sizeDouble') {
      script2.text = `
      TCWidget.init({
        apikey: '2f7589c35dd51428fc5d33de32dedb22', // Replace with your actual API key
        container: 'tireconnect'
      }).then(function (widget) {
        widget.searchBySize({
            width: {f:${this.width_f}, r:${this.width_r}},
            height: {f:${this.height_f}, r:${this.height_r}},
            rim: {f:${this.rim_f}, r:${this.rim_r}},
            season_id: '${this.season_id}'${this.offer_id != '' ? `,filters: {offers: ${this.offer_id}}` : ''}
        });
      });
      `;
    }  
    else {
      script2.text = '';
      this.router.navigate(['/home']);
    }
    this.renderer.appendChild(this.el.nativeElement, script2);

  }

}
