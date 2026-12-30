import { DOCUMENT } from '@angular/common';
import { DestroyRef, Injectable, Type, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationStart, Router } from '@angular/router';
import { Observable, Subject, filter } from 'rxjs';

export interface ModalOptions<TData = unknown> {
  title?: string;
  data?: TData;
  disableClose?: boolean;
}

export interface ActiveModal<TData = unknown, TResult = any> {
  component: Type<unknown>;
  title?: string;
  data?: TData;
  disableClose: boolean;
  close: (result?: TResult) => void;
}

@Injectable({ providedIn: 'root' })
export class ModalService {
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly document = inject(DOCUMENT);

  private readonly activeState = signal<ActiveModal<unknown, any> | null>(null);

  private resultSubject = new Subject<unknown>();

  readonly active = this.activeState.asReadonly();
  readonly isOpen = computed(() => this.activeState() !== null);

  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationStart => event instanceof NavigationStart),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe(() => this.dismiss(true));
  }

  open<TResult = unknown, TData = unknown>(
    component: Type<unknown>,
    options: ModalOptions<TData> = {},
  ): Observable<TResult | undefined> {
    this.resultSubject.complete();
    this.resultSubject = new Subject<unknown>();

    const closeTyped = (result?: TResult) => {
      this.activeState.set(null);
      this.setBodyScrollLock(false);
      this.resultSubject.next(result);
      this.resultSubject.complete();
    };

    this.activeState.set({
      component,
      title: options.title,
      data: options.data,
      disableClose: options.disableClose ?? false,
      close: (result?: unknown) => closeTyped(result as TResult),
    });

    this.setBodyScrollLock(true);

    return this.resultSubject.asObservable() as Observable<TResult | undefined>;
  }

  dismiss(force = false): void {
    const current = this.activeState();
    if (!current) return;
    if (current.disableClose && !force) return;
    current.close(undefined);
  }

  private setBodyScrollLock(locked: boolean): void {
    this.document.body.style.overflow = locked ? 'hidden' : '';
  }
}
