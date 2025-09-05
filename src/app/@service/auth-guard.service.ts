// auth-guard.service.ts

import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(next: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    // Implement your logic here to check if the user is allowed to access the route.
    // For example, you can check if the user clicked a button on the home page.

    const isUserAuthorized = localStorage.getItem('auth');

    if (!isUserAuthorized) {
      // Redirect to the home page if the user is not authorized.
      this.router.navigate(['/home']);
      return false;
    }

    return true;
  }
}
