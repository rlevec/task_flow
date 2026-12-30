import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { type Observable } from 'rxjs';
import { AuthService, type AuthUser } from '../../core/services/auth.service';
import { FetchService } from '../../core/services/fetch.service';
import { NotificationService } from '../../core/services/notification.service';
import { FormComponent } from '../../shared/components/form/form.component';
import type { AuthFormData, FormField, FormLink } from '../../shared/models/form.model';

type AuthFormType =
  | 'login'
  | 'registration'
  | 'accountActivation'
  | 'forgotPassword'
  | 'resendActivation'
  | 'resetPassword'
  | 'changeEmail'
  | 'changePassword';

interface Labels {
  value: string;
  isLink?: boolean;
  url?: string;
}

export interface SeparateValidator {
  regex: string;
  message: string;
}

interface ApiFormField {
  id: string | number;
  name: string;
  order?: number;
  frontendSlug?: string;
  label?: string;
  type?: string;
  inputType?: string;
  placeholder?: string;
  validator?: string;
  validationMessage?: string;
  requiredMessage?: string;
  required?: boolean;
  isPassword?: boolean;
  min?: number | string;
  max?: number | string;
  options?: string[];
  labels?: Labels[];
  separateValidators?: SeparateValidator[];
  validationPills?: boolean;
}

interface FormDataResponse {
  data: {
    header: string;
    description: string;
    button: string;
    fields: ApiFormField[];
    links: FormLink[];
  };
}

interface AuthApiResponse {
  message?: string;
  status?: number;
  error?: boolean;
  user?: AuthUser;
}

type FormValues = Record<string, string | boolean>;

@Component({
  standalone: true,
  selector: 'auth-flow-page',
  imports: [FormComponent],
  templateUrl: './auth-flow.page.html',
})
export class AuthFlowPage implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly fetchService = inject(FetchService);
  private readonly authService = inject(AuthService);
  private readonly notifications = inject(NotificationService);
  private readonly formType = this.route.snapshot.data['formType'] as AuthFormType;
  private readonly token = this.route.snapshot.paramMap.get('token') ?? '';

  readonly formData = signal<AuthFormData | null>(null);
  readonly loading = signal(true);
  readonly submitting = signal(false);

  ngOnInit(): void {
    this.fetchService.get<FormDataResponse>(`/formdata/${this.formType}`).subscribe({
      next: (response) => {
        this.formData.set(this.normalizeFormData(response.data));
        this.loading.set(false);
      },
      error: (error: HttpErrorResponse) => {
        this.notifications.error(this.readError(error, 'Unable to load this form.'));
        this.loading.set(false);
      },
    });
  }

  onSubmit(values: FormValues): void {
    if (['accountActivation', 'resetPassword'].includes(this.formType) && !this.token) {
      this.notifications.error(
        'The link is missing its security token. Request a new email and try again.',
      );
      return;
    }

    this.submitting.set(true);
    this.requestFor(values).subscribe({
      next: (response) => {
        this.submitting.set(false);
        this.notifications.success(response.message ?? 'Your request completed successfully.');

        if (this.formType === 'login') {
          const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') ?? '/';
          void this.router.navigateByUrl(returnUrl);
        }

        if (this.formType === 'changeEmail') {
          this.authService.updateCurrentUserEmail(String(values['email'] ?? ''));
        }
      },
      error: (error: HttpErrorResponse) => {
        this.submitting.set(false);
        this.notifications.error(this.readError(error, 'The request could not be completed.'));
      },
    });
  }

  private requestFor(values: FormValues): Observable<AuthApiResponse> {
    const email = String(values['email'] ?? '');
    const password = String(values['password'] ?? '');
    const terms = Boolean(values['terms']);

    switch (this.formType) {
      case 'login':
        return this.authService.login({ email, password });
      case 'registration':
        return this.post('/auth/register', { email, password, terms });
      case 'accountActivation':
        return this.post('/auth/account-activation', {
          token: this.token,
          activationCode: String(values['activationCode'] ?? ''),
        });
      case 'forgotPassword':
        return this.post('/auth/forgot-password', { email });
      case 'resendActivation':
        return this.post('/auth/resend-activation', { email });
      case 'resetPassword':
        return this.post('/auth/reset-password', {
          token: this.token,
          resetCode: String(values['resetCode'] ?? ''),
          password,
        });
      case 'changeEmail':
        return this.post('/auth/change-email', {
          newEmail: email,
          password,
        });
      case 'changePassword':
        return this.post('/auth/change-password', {
          password,
          newPassword: String(values['newPassword'] ?? ''),
        });
    }
  }

  private post(path: string, body: Record<string, any>): Observable<AuthApiResponse> {
    return this.fetchService.post<AuthApiResponse, typeof body>(path, body);
  }

  private normalizeFormData(data: FormDataResponse['data']): AuthFormData {
    const fields: FormField[] = data.fields.map((field, index) => {
      const type = field.type ?? field.inputType ?? 'text';

      return {
        id: index + 1,
        order: field.order ?? index + 1,
        frontendSlug: field.frontendSlug ?? field.name,
        label: field.label ?? this.labelFor(field.name),
        name: field.name,
        type,
        inputType: type === 'checkbox' || type === 'select' ? type : 'text',
        placeholder: field.placeholder,
        validator: field.validator ?? '',
        validationMessage: field.validationMessage,
        requiredMessage: field.requiredMessage ?? `${this.labelFor(field.name)} is required!`,
        required: field.required ?? true,
        isPassword: field.isPassword ?? type === 'password',
        labels: field.labels ?? [],
        minLength: type === 'number' ? undefined : this.toLimit(field.min),
        maxLength: type === 'number' ? undefined : this.toLimit(field.max),
        options: field.options ?? [],
        separateValidators: field.separateValidators ?? [],
        validationPills: Boolean(field.validationPills),
      };
    });

    return {
      header: data.header,
      description: data.description,
      button: data.button,
      fields,
      links: data.links ?? [],
    };
  }

  private toLimit(value: number | string | undefined): number | undefined {
    if (value === undefined) return undefined;
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : undefined;
  }

  private labelFor(name: string): string {
    return name
      .replace(/([a-z])([A-Z])/g, '$1 $2')
      .replace(/[_-]+/g, ' ')
      .replace(/^\w/, (letter) => letter.toUpperCase());
  }

  private readError(error: HttpErrorResponse, fallback: string): string {
    return error.error?.message ?? fallback;
  }
}
