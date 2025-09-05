import { Component, ElementRef, Renderer2, AfterViewInit, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-wheels-page',
  templateUrl: './wheels-page.component.html',
  styleUrls: ['./wheels-page.component.scss']
})
export class WheelsPageComponent implements AfterViewInit , OnInit {

  titleData: string = `nextlvl.ca - YEG's Tire Hub - Find Wheels for Your Vehicle`;
  ogTitleData: string = `Find Wheels for Your Vehicle - Edmonton's Premier Tire Hub | nextlvl.ca`;
  ogDescriptionData: string = `Find the perfect wheels for your vehicle at NEXTLVL PERFORMANCE. Select your year, make, and model to get started.`;
  ogImageData: string = `https://nextlvl.ca/assets/images/OG.png`;

  // Define keywords dynamically
  keywords: string = "tyres, winter tires, summee tires, remote starter, Command start, In the city of Edmonton ab Canada, wheels, wheel search, vehicle wheels, custom wheels";
  currentURL: string = this.router.url; // Get the current URL
  baseUrl: string = 'https://nextlvl.ca';

  constructor(private el: ElementRef, private renderer: Renderer2, private route: ActivatedRoute, private router: Router, private meta: Meta) {}

  ngOnInit(): void {
    // Set metadata
    this.meta.updateTag({ name: 'title', content: this.titleData });
    this.meta.updateTag({ name: 'keywords', content: this.keywords });
    this.meta.updateTag({ rel: 'canonical', href: this.baseUrl + this.currentURL });

    // Open Graph meta tags
    this.meta.updateTag({ property: 'og:title', content: this.ogTitleData });
    this.meta.updateTag({ property: 'og:description', content: this.ogDescriptionData });
    this.meta.updateTag({ property: 'og:image', content: this.ogImageData });
    this.meta.updateTag({ property: 'og:url', content: this.baseUrl + this.currentURL });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    // Add schema markup
    if (typeof document !== 'undefined') {
      this.addWebPageSchema();
    }
  }


  ngAfterViewInit() {
    // Create and append a script element for the second script
    const script2 = this.renderer.createElement('script');
    script2.type = 'text/javascript';
    script2.text = `
      TCWidget.initWheels({
        apikey: '2f7589c35dd51428fc5d33de32dedb22',
      container: 'tireconnect'
      });
      `;
    this.renderer.appendChild(this.el.nativeElement, script2);

  }

  
  addWebPageSchema(): void {
    const schema = {
      '@context': 'http://schema.org',
      '@type': 'WebPage',
      name: this.titleData,
      description: this.ogDescriptionData,
      url: this.baseUrl + this.currentURL,
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schema);

    document.head.appendChild(script);
  }
}

