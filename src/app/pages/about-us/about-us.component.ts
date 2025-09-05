import { Component, OnInit } from '@angular/core';
import { BreakpointObserver } from '@angular/cdk/layout';
import { Meta } from '@angular/platform-browser';
import { Router } from '@angular/router';

@Component({
  selector: 'app-about-us',
  templateUrl: './about-us.component.html',
  styleUrls: ['./about-us.component.scss']
})
export class AboutUsComponent implements OnInit{

  MAX_BREAK: string = '(min-width: 955px)';
  MEDIUM_LOWER_BREAK: string = '(min-width: 655px)';
  MEDIUM_UPPER_BREAK: string = '(max-width: 954.98px)';
  MIN_BREAK: string = '(max-width: 654.98px)';

  isDefaultLayout: boolean = false;
  isMediumLayout: boolean = false;
  isMobileLayout: boolean = false;

  titleData:string = `nextlvl.ca - YEG's Tire Hub - About`; 
  ogTitleData:string = `About Us - Edmonton's Premier Tire Hub | nextlvl.ca`; 
  ogDescriptionData:string = `Discover the story behind nextlvl - Edmonton's leading tire hub. Learn about our mission, experience, and commitment to excellence.`; 
  ogImageData:string = `https://nextlvl.ca/assets/images/OG.png`; 

  // Define keywords dynamically
  keywords: string = "tyres, winter tires, summee tires, remote starter, Command start, In the city of Edmonton ab Canada, nextlvl, tire shop, Edmonton, tire hub, car enthusiasts, aftermarket performance, automotive services, Edmonton tire shop";
  currentURL:string = this.router.url; // Get the current URL
  baseUrl:string = 'https://nextlvl.ca'

  constructor(public router: Router, private breakpointObserver: BreakpointObserver, private meta: Meta){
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

  
  ngOnInit(): void {
    // Set metadata
    this.meta.updateTag({ name: 'title', content: this.titleData });
    this.meta.updateTag({ name: 'keywords', content: this.keywords });
    this.meta.updateTag({ rel: 'canonical', href: this.baseUrl + this.currentURL });

    // Open Graph meta tags
    this.meta.updateTag({ property: 'og:title', content: this.ogTitleData });
    this.meta.updateTag({ property: 'og:description', content: this.ogDescriptionData}); 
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
      '@type': 'AboutPage',
      name: this.titleData,
      description: this.ogDescriptionData,
      url: this.baseUrl + this.currentURL,
      about: {
        '@type': 'Organization',
        name: 'NEXTLVL PERFORMANCE',
        foundingDate: '2010',
        founders: [{
          '@type': 'Person',
          name: 'Supreet Sahni'
        }],
        address: {
          '@type': 'PostalAddress',
          streetAddress: '9722 27 Ave NW',
          addressLocality: 'Edmonton',
          addressRegion: 'AB',
          postalCode: 'T6N 1B2',
          addressCountry: 'CA'
        },
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'Customer Support',
          email: 'supreet@nextlvl.ca',
        }
      }
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schema);

    document.head.appendChild(script);
  }

}
