import { Component, OnInit } from '@angular/core';
import { Meta } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { BreakpointObserver } from '@angular/cdk/layout';

@Component({
  selector: 'app-home-page',
  templateUrl: './home-page.component.html',
  styleUrls: ['./home-page.component.scss']
})
export class HomePageComponent implements OnInit{

  MAX_BREAK: string = '(min-width: 1148px)';
  MEDIUM_LOWER_BREAK: string = '(min-width: 685px)';
  MEDIUM_UPPER_BREAK: string = '(max-width: 1147.98px)';
  MIN_BREAK: string = '(max-width: 684.98px)';

  isDefaultLayout: boolean = false;
  isMediumLayout: boolean = false;
  isMobileLayout: boolean = false;

  titleData:string = `nextlvl.ca - YEG's Tire Hub - Home`; 
  ogTitleData:string = `nextlvl - Tires, Remote Starters, Stereos and More`; 
  ogDescriptionData:string = `YEG's Tire Hub - Elevate your driving experience with premium auto parts and tires from nextlvl.ca. Shop now for top-quality products and exceptional service.`; 
  ogImageData:string = `https://nextlvl.ca/assets/images/OG.png`; 

  // Define keywords dynamically
  keywords: string = "tyres, winter tires, summee tires, remote starter, Command start, In the city of Edmonton ab Canada, premium auto parts, tires, wheels, remote starters, stereos, backup cameras, Edmonton";
  currentURL:string = this.router.url; // Get the current URL
  baseUrl:string = 'https://nextlvl.ca'

  constructor(
    public router: Router, 
    private breakpointObserver: BreakpointObserver,
    private meta: Meta
  ) {
    breakpointObserver.observe([
      this.MAX_BREAK, 
      this.MEDIUM_LOWER_BREAK,
      this.MEDIUM_UPPER_BREAK,
      this.MIN_BREAK,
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
