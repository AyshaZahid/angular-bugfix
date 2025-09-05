import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomePageComponent } from './pages/home-page/home-page.component';
import { AboutUsComponent } from './pages/about-us/about-us.component';
import { CatalogueComponent } from './pages/catalogue/catalogue.component';
import { ProductPageComponent } from './pages/product-page/product-page.component';
import { PrivacyPolicyComponent } from './pages/privacy-policy/privacy-policy.component';
import { TermsOfServiceComponent } from './pages/terms-of-service/terms-of-service.component';
import { PageNotFoundComponent } from './pages/page-not-found/page-not-found.component';
import { RouteConstants } from './data/route.constants';
import { TiresPageComponent } from './pages/tires-page/tires-page.component';
import { OffersPageComponent } from './pages/offers-page/offers-page.component';
import { AuthGuard } from './@service/auth-guard.service';
import { WheelsPageComponent } from './pages/wheels-page/wheels-page.component';

const routes: Routes = [
  {path: RouteConstants.HOME, component: HomePageComponent},
  {path: RouteConstants.ABOUT_US, component: AboutUsComponent},
  {path: RouteConstants.CATALOGUE, component: CatalogueComponent},
  {path: RouteConstants.PRODUCTS, component: ProductPageComponent},
  {path: RouteConstants.PRIVACY_POLICY, component: PrivacyPolicyComponent},
  {path: RouteConstants.TERMS_OF_SERVICE, component: TermsOfServiceComponent},
  {path: RouteConstants.TIRES, component: TiresPageComponent, canActivate: [AuthGuard]},
  {path: RouteConstants.WHEELS, component: WheelsPageComponent, canActivate: [AuthGuard]},
  {path: RouteConstants.OFFERS, component: OffersPageComponent},
  {path: '', redirectTo: '/home', pathMatch: 'full'},
  {path: '**', component: PageNotFoundComponent},
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
