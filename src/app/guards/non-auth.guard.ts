import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const nonAuthGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const currentUser = localStorage.getItem('currentUser');
  
  if (currentUser) {
    // User is already logged in, redirect to home
    router.navigateByUrl('/tabs/home');
    return false;
  } else {
    // User is not logged in, allow access
    return true;
  }
};