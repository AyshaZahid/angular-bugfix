import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import {MatProgressSpinnerModule} from '@angular/material/progress-spinner';
import {MatSelectModule} from '@angular/material/select';
import {MatDialogModule, MatDialogRef} from '@angular/material/dialog';
import {LayoutModule} from '@angular/cdk/layout';
import {MatSidenavModule} from '@angular/material/sidenav';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './layout-components/header/header.component';
import { FooterComponent } from './layout-components/footer/footer.component';
import { HomePageComponent } from './pages/home-page/home-page.component';
import { AboutUsComponent } from './pages/about-us/about-us.component';
import { CatalogueComponent } from './pages/catalogue/catalogue.component';
import { ProductPageComponent } from './pages/product-page/product-page.component';
import { PrivacyPolicyComponent } from './pages/privacy-policy/privacy-policy.component';
import { TermsOfServiceComponent } from './pages/terms-of-service/terms-of-service.component';
import { PageNotFoundComponent } from './pages/page-not-found/page-not-found.component';
import { OrangeButtonComponent } from './common/orange-button/orange-button.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CdkAccordionModule } from '@angular/cdk/accordion';
import { AccordionComponent } from './common/accordion/accordion.component';
import { TireWidgetComponent } from './common/tire-widget/tire-widget.component';
import { OffersPanelComponent } from './common/offers-panel/offers-panel.component';
import { OffersCardComponent } from './common/offers-card/offers-card.component';
import { ServicesSectionComponent } from './common/services-section/services-section.component';
import { TiresPageComponent } from './pages/tires-page/tires-page.component';
import { OffersPageComponent } from './pages/offers-page/offers-page.component';
import { HttpClientModule } from '@angular/common/http';
import { TireConnectSerive } from './@service/tire-connect.service';
import { ReactiveFormsModule } from '@angular/forms';
import { TireWidgetDialogComponent } from './common/tire-widget-dialog/tire-widget-dialog.component';
import { BookingIframeComponent } from './common/booking-iframe/booking-iframe.component';
import { TireBannerComponent } from './common/tire-banner/tire-banner.component';
import { SidenavComponent } from './layout-components/sidenav/sidenav.component';
import { LocalStoreService } from './@service/local-store.service';
import { WheelsPageComponent } from './pages/wheels-page/wheels-page.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    HomePageComponent,
    AboutUsComponent,
    CatalogueComponent,
    ProductPageComponent,
    PrivacyPolicyComponent,
    TermsOfServiceComponent,
    PageNotFoundComponent,
    OrangeButtonComponent,
    AccordionComponent,
    TireWidgetComponent,
    OffersPanelComponent,
    OffersCardComponent,
    ServicesSectionComponent,
    TiresPageComponent,
    OffersPageComponent,
    TireWidgetDialogComponent,
    BookingIframeComponent,
    TireBannerComponent,
    SidenavComponent,
    WheelsPageComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    CdkAccordionModule,
    HttpClientModule,
    MatProgressSpinnerModule,
    MatSelectModule,
    ReactiveFormsModule,
    MatDialogModule,
    LayoutModule,
    MatSidenavModule
  ],
  providers: [
    TireConnectSerive,
    LocalStoreService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
