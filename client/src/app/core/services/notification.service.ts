import { Injectable, signal } from '@angular/core';

export type NotificationKind = 'success' | 'error' | 'info';

export interface AppNotification {
  id: number;
  kind: NotificationKind;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly _notifications = signal<AppNotification[]>([]);
  private readonly timers = new Map<number, ReturnType<typeof setTimeout>>();
  private nextId = 0;

  readonly notifications = this._notifications.asReadonly();

  success(message: string): void {
    this.show(message, 'success');
  }

  error(message: string): void {
    this.show(message, 'error', 7000);
  }

  info(message: string): void {
    this.show(message, 'info');
  }

  dismiss(id: number): void {
    const timer = this.timers.get(id);
    if (timer) clearTimeout(timer);
    this.timers.delete(id);
    this._notifications.update((items) => items.filter((item) => item.id !== id));
  }

  private show(message: string, kind: NotificationKind, duration = 5000): void {
    const id = ++this.nextId;
    this._notifications.update((items) => [...items.slice(-3), { id, kind, message }]);
    this.timers.set(id, setTimeout(() => this.dismiss(id), duration));
  }
}