import { inject } from '@angular/core';
import {
  ActivatedRouteSnapshot,
  CanActivateFn,
  Router,
  RouterStateSnapshot,
  UrlTree,
} from '@angular/router';
import { AuthService } from '../services/auth.service';

export interface AuthGuardOptions {
  requireAuth?: boolean;
  redirectTo?: string;
  queryParamKey?: string;
}

export const authGuard = (options: AuthGuardOptions = {}): CanActivateFn => {
  const {
    requireAuth = true,
    redirectTo = requireAuth ? '/auth/login' : '/',
    queryParamKey,
  } = options;

  return (_route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean | UrlTree => {
    const authService = inject(AuthService);
    const router = inject(Router);
    const isAuth = authService.isAuthenticated();

    const allowed = requireAuth ? isAuth : !isAuth;
    if (allowed) {
      return true;
    }

    const queryParams = requireAuth && queryParamKey ? { [queryParamKey]: state.url } : undefined;

    return router.createUrlTree([redirectTo], { queryParams });
  };
};
