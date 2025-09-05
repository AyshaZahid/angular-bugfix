import { Component, OnInit } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { AccordionInfo } from 'src/app/data/objects';
import { BreakpointObserver } from '@angular/cdk/layout';
import { Router } from '@angular/router';

@Component({
  selector: 'app-terms-of-service',
  templateUrl: './terms-of-service.component.html',
  styleUrls: ['./terms-of-service.component.scss']
})
export class TermsOfServiceComponent implements OnInit {

  accordionInfo: AccordionInfo[] = [
    {
      title: 'Services',
      body: 'NEXTLVL PERFORMANCE INC. provides automotive repair and maintenance services. All services are provided as-is and are subject to availability.'
    } as AccordionInfo, 
    {
      title: 'Liability',
      body: 'NEXTLVL PERFORMANCE INC. is not liable for any damages, injuries, or losses resulting from the use of our services. Customers are advised to follow safety guidelines and recommendations.'
    } as AccordionInfo, 
    {
      title: 'Payment',
      body: 'Payment for services is due at the time the services are rendered. Prices are subject to change without notice. We accept various payment methods as indicated at our facility.'
    } as AccordionInfo, 
    {
      title: 'Refunds',
      body: 'Sample Text'
    } as AccordionInfo, 
    {
      title: 'Modification of Terms',
      body: 'Sample Text'
    } as AccordionInfo, 
    {
      title: 'Contact Us',
      body: 'Sample Text'
    } as AccordionInfo, 
  ];

  MIN_BREAK: string = '(max-width: 768px)';

  isDefaultLayout: boolean = false;
  isMobileLayout: boolean = false;


  titleData: string = `nextlvl.ca - YEG's Tire Hub - Terms of Service`;
  ogTitleData: string = `Terms of Service - Edmonton's Premier Tire Hub | nextlvl.ca`;
  ogDescriptionData: string = `Read and agree to our Terms of Service at NEXTLVL PERFORMANCE, Edmonton's premier tire hub.`;
  ogImageData: string = `https://nextlvl.ca/assets/images/OG.png`;

  // Define keywords dynamically
  keywords: string = "tyres, winter tires, summee tires, remote starter, Command start, In the city of Edmonton ab Canada, terms of service, automotive services, liability, payment, refunds, modification of terms";
  currentURL: string = this.router.url; // Get the current URL
  baseUrl: string = 'https://nextlvl.ca';

  constructor(
    public router: Router,
    private breakpointObserver: BreakpointObserver,
    private meta: Meta
  ) {
    breakpointObserver.observe([
      this.MIN_BREAK
      ]).subscribe(result => {
        if(result.breakpoints[this.MIN_BREAK]){
          this.isDefaultLayout = false;
          this.isMobileLayout = true;
        }else {
          this.isDefaultLayout = true;
          this.isMobileLayout = false;
        }
      });
  }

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
