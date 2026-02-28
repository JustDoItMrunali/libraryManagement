import { inject } from '@angular/core';
import { CanActivateFn, Route, Router, UrlSegment, UrlTree } from '@angular/router';
import { AuthService } from '../../auth-service';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const authService = inject(AuthService);

  // If no token/role, they aren't logged in
  if (!authService.isLoggedIn()) {
    return router.createUrlTree(['/auth/login']);
  }

  return true; // Let them through to the next guard (librarianGuard)
};