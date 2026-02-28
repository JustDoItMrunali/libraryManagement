import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../../auth-service';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const errorInterceptorInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  return next(req).pipe(
    catchError((error) => {
      if ([401, 403].includes(error.status)) {
        authService.logout();
        router.navigate(['/auth/login']);
      }

      const errorMessage = error.error?.message || error.statusText;
      console.error('API Error:', errorMessage);

      return throwError(() => error);
    })
  );
};
