import { Injectable, computed, inject, signal } from '@angular/core';
import { catchError, map, Observable, of, tap } from 'rxjs';
import { FetchService } from './fetch.service';

export interface AuthUser {
  id: number;
  email: string;
}

export interface LoginResponse {
  error: false;
  status: number;
  isLogin: true;
  message: string;
  user: AuthUser;
}

export interface RegisterResponse {
  error: false;
  status: number;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly fetchService = inject(FetchService);
  private readonly _currentUser = signal<AuthUser | null>(null);

  readonly currentUser = this._currentUser.asReadonly();
  readonly isAuthenticated = computed(() => this._currentUser() !== null);

  restoreSession(): Observable<void> {
    return this.fetchService.get<{ user: AuthUser }>('/auth/session').pipe(
      tap(({ user }) => this._currentUser.set(user)),
      map(() => undefined),
      catchError(() => {
        this._currentUser.set(null);
        return of(undefined);
      }),
    );
  }

  login(credentials: { email: string; password: string }): Observable<LoginResponse> {
    return this.fetchService
      .post<LoginResponse, typeof credentials>('/auth/login', credentials)
      .pipe(tap(({ user }) => this._currentUser.set(user)));
  }

  register(credentials: { email: string; password: string }): Observable<RegisterResponse> {
    return this.fetchService.post<RegisterResponse, typeof credentials>(
      '/auth/register',
      credentials,
    );
  }

  updateCurrentUserEmail(email: string): void {
    const user = this._currentUser();
    if (user) this._currentUser.set({ ...user, email });
  }

  logout(): Observable<void> {
    return this.fetchService
      .post<{ error: false; status: number; message: string }, Record<string, never>>(
        '/auth/logout',
        {},
      )
      .pipe(map(() => this._currentUser.set(null)));
  }
}
