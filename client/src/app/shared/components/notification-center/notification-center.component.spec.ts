import { TestBed } from '@angular/core/testing';
import { NotificationService } from '../../../core/services/notification.service';
import { NotificationCenterComponent } from './notification-center.component';

describe('NotificationCenterComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NotificationCenterComponent],
    }).compileComponents();
  });

  it('renders notifications and dismisses the selected item', () => {
    const fixture = TestBed.createComponent(NotificationCenterComponent);
    const notifications = TestBed.inject(NotificationService);
    notifications.success('Account created');
    notifications.error('Could not sign in');

    fixture.detectChanges();

    const host = fixture.nativeElement as HTMLElement;
    expect(host.querySelectorAll('.notification')).toHaveLength(2);
    expect(host.querySelector('[role="alert"]')?.textContent).toContain('Could not sign in');

    (host.querySelector('[aria-label="Dismiss notification"]') as HTMLButtonElement).click();
    fixture.detectChanges();

    expect(host.querySelectorAll('.notification')).toHaveLength(1);
    expect(host.textContent).toContain('Could not sign in');
  });
});
