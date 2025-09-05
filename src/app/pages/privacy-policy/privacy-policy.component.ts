import { Component , OnInit} from '@angular/core';
import { AccordionInfo } from 'src/app/data/objects';
import { BreakpointObserver } from '@angular/cdk/layout';
import { Meta } from '@angular/platform-browser';
import { Router } from '@angular/router';

@Component({
  selector: 'app-privacy-policy',
  templateUrl: './privacy-policy.component.html',
  styleUrls: ['./privacy-policy.component.scss']
})
export class PrivacyPolicyComponent implements OnInit{

  accordionInfo: AccordionInfo[] = [
    {
      title: 'Information Collection and Use',
      body: 'We want to emphasize that NEXTLVL PERFORMANCE INC. operates as an automotive shop and does not collect, store, or process any customer information beyond what is necessary to provide our services. We do not collect personal information for marketing purposes.'
    } as AccordionInfo, 
    {
      title: 'Limited Liability',
      body: 'NEXTLVL PERFORMANCE INC. is not liable for any damages or losses resulting from the use of our services. While we take all necessary precautions to ensure the quality of our work, automotive services inherently carry risks, and customers are advised to exercise caution and follow recommended safety guidelines.'
    } as AccordionInfo, 
    {
      title: 'Contact Us',
      body: 'If you have any questions about our privacy policy or our services, please feel free to contact us.'
    } as AccordionInfo
  ];
  MIN_BREAK: string = '(max-width: 768px)';
  isDefaultLayout: boolean = false;
  isMobileLayout: boolean = false;

  titleData: string = `nextlvl.ca - YEG's Tire Hub - Privacy Policy`;
  ogTitleData: string = `Privacy Policy - Edmonton's Premier Tire Hub | nextlvl.ca`;
  ogDescriptionData: string = `Read about our Privacy Policy at NEXTLVL PERFORMANCE, Edmonton's premier tire hub.`;
  ogImageData: string = `https://nextlvl.ca/assets/images/OG.png`;

  // Define keywords dynamically
  keywords: string = "tyres, winter tires, summee tires, remote starter, Command start, In the city of Edmonton ab Canada, privacy policy, automotive services, data collection, liability, contact us";
  currentURL: string = this.router.url; // Get the current URL
  baseUrl: string = 'https://nextlvl.ca';

  constructor(   
    public router: Router,
    private breakpointObserver: BreakpointObserver,
    private meta: Meta
  ){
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
