import { HttpErrorResponse } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { AuthService } from '../../core/services/auth.service';
import { FetchService } from '../../core/services/fetch.service';
import { NotificationService } from '../../core/services/notification.service';
import { AuthFlowPage } from './auth-flow.page';

describe('AuthFlowPage', () => {
  let routeSnapshot: {
    data: Record<string, string>;
    paramMap: { get: (name: string) => string | null };
    queryParamMap: { get: (name: string) => string | null };
  };
  let fetchService: { get: ReturnType<typeof vi.fn>; post: ReturnType<typeof vi.fn> };
  let authService: {
    login: ReturnType<typeof vi.fn>;
    updateCurrentUserEmail: ReturnType<typeof vi.fn>;
  };
  let notifications: { success: ReturnType<typeof vi.fn>; error: ReturnType<typeof vi.fn> };
  let router: { navigateByUrl: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    routeSnapshot = {
      data: { formType: 'registration' },
      paramMap: { get: () => null },
      queryParamMap: { get: () => '/dashboard' },
    };
    fetchService = {
      get: vi.fn(() =>
        of({ data: { header: 'Test', description: '', button: 'Submit', fields: [], links: [] } }),
      ),
      post: vi.fn(() => of({ message: 'Request complete' })),
    };
    authService = {
      login: vi.fn(() => of({ message: 'Signed in' })),
      updateCurrentUserEmail: vi.fn(),
    };
    notifications = {
      success: vi.fn(),
      error: vi.fn(),
    };
    router = { navigateByUrl: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [AuthFlowPage],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            get snapshot() {
              return routeSnapshot;
            },
          },
        },
        { provide: Router, useValue: router },
        { provide: FetchService, useValue: fetchService },
        { provide: AuthService, useValue: authService },
        { provide: NotificationService, useValue: notifications },
      ],
    }).compileComponents();
  });

  it('loads the matching server form metadata', () => {
    const fixture = TestBed.createComponent(AuthFlowPage);
    fixture.componentInstance.ngOnInit();

    expect(fetchService.get).toHaveBeenCalledWith('/formdata/registration');
    expect(fixture.componentInstance.loading()).toBe(false);
  });

  it('posts registration values to the register endpoint', () => {
    const fixture = TestBed.createComponent(AuthFlowPage);
    fixture.componentInstance.onSubmit({ email: 'person@example.com', password: 'ValidPass1!' });

    expect(fetchService.post).toHaveBeenCalledWith('/auth/register', {
      email: 'person@example.com',
      password: 'ValidPass1!',
    });
    expect(notifications.success).toHaveBeenCalledWith('Request complete');
  });

  it('includes the route token when activating an account', () => {
    routeSnapshot.data = { formType: 'accountActivation' };
    routeSnapshot.paramMap = { get: () => 'activation-token' };
    const fixture = TestBed.createComponent(AuthFlowPage);
    fixture.componentInstance.onSubmit({ activationCode: '123456' });

    expect(fetchService.post).toHaveBeenCalledWith('/auth/account-activation', {
      token: 'activation-token',
      activationCode: '123456',
    });
  });

  it('does not submit token-based forms without a route token', () => {
    routeSnapshot.data = { formType: 'accountActivation' };
    const fixture = TestBed.createComponent(AuthFlowPage);
    fixture.componentInstance.onSubmit({ activationCode: '123456' });

    expect(fetchService.post).not.toHaveBeenCalled();
    expect(notifications.error).toHaveBeenCalledWith(
      'The link is missing its security token. Request a new email and try again.',
    );
  });

  it('notifies on API errors and clears the submitting state', () => {
    fetchService.post.mockReturnValue(
      throwError(
        () => new HttpErrorResponse({ status: 400, error: { message: 'Email already used' } }),
      ),
    );
    const fixture = TestBed.createComponent(AuthFlowPage);
    fixture.componentInstance.onSubmit({ email: 'person@example.com', password: 'ValidPass1!' });

    expect(notifications.error).toHaveBeenCalledWith('Email already used');
    expect(fixture.componentInstance.submitting()).toBe(false);
  });

  it('logs in and navigates to the requested return URL', () => {
    routeSnapshot.data = { formType: 'login' };
    const fixture = TestBed.createComponent(AuthFlowPage);
    fixture.componentInstance.onSubmit({ email: 'person@example.com', password: 'ValidPass1!' });

    expect(authService.login).toHaveBeenCalledWith({
      email: 'person@example.com',
      password: 'ValidPass1!',
    });
    expect(router.navigateByUrl).toHaveBeenCalledWith('/dashboard');
  });
});
