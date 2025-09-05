import { HttpClient } from '@angular/common/http';
import { AfterViewInit, Component, ElementRef, OnDestroy, Renderer2, ViewChild } from '@angular/core';
import { MatSidenav } from '@angular/material/sidenav';
import { Router, NavigationEnd } from '@angular/router';
import { Subscription } from 'rxjs';
import { RouteConstants } from './data/route.constants';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements AfterViewInit, OnDestroy {
  title = 'nextlvl-frontend';
  @ViewChild(MatSidenav)
  drawer!: MatSidenav;
  private routerEventsSubscription: Subscription;

  constructor(private el: ElementRef, private renderer: Renderer2, private http: HttpClient, private router: Router) {
    this.routerEventsSubscription = this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        if (event.url === '/wheels') {
          // Unsubscribe after first reload when navigating away from '/wheels'
          const reloadSubscription = this.router.events.subscribe(innerEvent => {
            if (innerEvent instanceof NavigationEnd && innerEvent.url !== '/wheels') {
              reloadSubscription.unsubscribe();
              location.reload();
            }
          });
        }
      }
    });
  }

  ngOnDestroy() {
    this.routerEventsSubscription.unsubscribe();
  }

  ngAfterViewInit(): void {
    // Create and append a script element for the first script
    const script1 = this.renderer.createElement('script');
    script1.type = 'text/javascript';
    script1.src = '../assets/javascript/tc-main-widget.js';
    this.renderer.appendChild(this.el.nativeElement, script1);

    this.loadAndAppendStyle();
    this.addSchemaMarkup();

    localStorage.setItem('auth', '');
  }

  private loadAndAppendStyle() {
    // Replace 'path-to-your-styles.css' with the actual path to your CSS file
    const cssFilePath = '../assets/styles/tire-widget.css';

    // Fetch the CSS file content using HttpClient
    this.http.get(cssFilePath, { responseType: 'text' }).subscribe(
      (cssContent) => {
        // Create a style element
        const styleElement = this.renderer.createElement('style');

        // Set the content of the style element
        this.renderer.appendChild(styleElement, this.renderer.createText(cssContent));

        // Append the style element to the main DOM
        this.renderer.appendChild(this.el.nativeElement, styleElement);
        console.log(this.el.nativeElement);
      },
      (error) => {
        console.error(`Error loading CSS file: ${error}`);
      }
    );
  }


  private addSchemaMarkup(): void {
    const structuredData = {
      "@context": "http://schema.org",
      "@type": "Organization",
      name: "NEXTLVL PERFORMANCE",
      alternateName: "NEXTLVL TIRES & ACCESSORIES",
      logo: "https://nextlvl.ca/assets/images/Logo.svg",
      description: "Edmonton's hub for tires, wheels, remote starters, stereos and security systems! Explore top tire and wheel options for all seasons, order and book online!",
      url: "https://nextlvl.ca",
      founder: "Supreet Sahni",
      funder: "Self",
      numberOfEmployees: "3",
      parentOrganization: "NEXTLVL PERFORMANCE INC.",
      slogan: "Elevate your drive with nextlvl",
      sameAs: [
        "https://www.facebook.com//nextlvl.ca?mibextid=LQQJ4d",     
        "https://www.instagram.com/nextlvlyeg",   
        // Add more social media profiles
      ],
      contactPoint: {
        "@type": "ContactPoint",
        email: "supreet@nextlvl.ca",
        contactType: "Customer Support",
      },
    };

    const script = this.renderer.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(structuredData);

    this.renderer.appendChild(this.el.nativeElement.ownerDocument.head, script);
  }



  setSidenav(): void {
    this.drawer.toggle();
  }
}
