import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, signal } from '@angular/core';
import { NgIcon } from '@ng-icons/core';
import { Router } from '@angular/router';
import {
  lucideLayoutDashboard,
  lucidePanelLeftClose,
  lucidePanelLeftOpen,
  lucideSlidersVertical,
  lucideLogOut,
  lucideUser,
  lucideCheckSquare,
  lucideFolderKanban,
  lucideCalendarDays,
} from '@ng-icons/lucide';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { FetchService } from '../../core/services/fetch.service';
import { NotificationService } from '../../core/services/notification.service';
import { ButtonComponent } from '../../shared/components/button/button.component';
import type { SidebarConfig } from '../../shared/models/sidebar.model';
import type { IconType } from '@ng-icons/core';
import { AuthService } from '../../core/services/auth.service';

const NAV_ICONS: Record<string, IconType> = {
  overview: lucideLayoutDashboard,
  tasks: lucideCheckSquare,
  projects: lucideFolderKanban,
  calendar: lucideCalendarDays,
  team: lucideCalendarDays,
  settings: lucideSlidersVertical,
};

@Component({
  standalone: true,
  selector: 'main-layout',
  imports: [ButtonComponent, NgIcon, RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss',
})
export class MainLayoutComponent implements OnInit {
  private readonly fetchService = inject(FetchService);
  private readonly notifications = inject(NotificationService);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly sidebar = signal<SidebarConfig | null>(null);
  readonly sidebarCollapsed = signal(false);

  readonly panelOpenIcon = lucidePanelLeftOpen;
  readonly panelCloseIcon = lucidePanelLeftClose;
  readonly logoutIcon = lucideLogOut;
  readonly userIcon = lucideUser;

  ngOnInit(): void {
    this.fetchService.get<{ data: SidebarConfig }>('/formdata/sidebar').subscribe({
      next: (response) => this.sidebar.set(response.data),
      error: (error: HttpErrorResponse) => {
        this.notifications.error(error.error?.message ?? 'Unable to load navigation.');
      },
    });
  }

  toggleSidebar(): void {
    this.sidebarCollapsed.update((collapsed) => !collapsed);
  }

  iconFor(id: string): IconType {
    return NAV_ICONS[id] ?? lucideLayoutDashboard;
  }

  protected openProfile(): void {
    void this.router.navigate(['/profile']);
  }

  readonly loggingOut = signal(false);

  logout(): void {
    this.loggingOut.set(true);
    this.authService.logout().subscribe({
      next: () => {
        this.notifications.success('You have been logged out successfully.');
        void this.router.navigateByUrl('/auth/login');
      },
      error: (error: HttpErrorResponse) => {
        this.loggingOut.set(false);
        this.notifications.error(error.error?.message ?? 'Unable to sign out. Please try again.');
      },
    });
  }
}
