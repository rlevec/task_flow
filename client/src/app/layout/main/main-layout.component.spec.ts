import { TestBed } from '@angular/core/testing';
import { provideIcons } from '@ng-icons/core';
import { lucideLayoutDashboard, lucidePanelLeftClose, lucidePanelLeftOpen } from '@ng-icons/lucide';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { FetchService } from '../../core/services/fetch.service';
import { MainLayoutComponent } from './main-layout.component';

describe('MainLayoutComponent', () => {
  it('loads the sidebar metadata and toggles the collapsed layout', async () => {
    const fetchService = {
      get: vi.fn(() =>
        of({
          data: {
            title: 'Commerce Admin',
            sections: [
              {
                id: 'general',
                label: 'General',
                items: [{ id: 'dashboard', label: 'Dashboard', route: '/admin' }],
              },
            ],
          },
        }),
      ),
    };

    await TestBed.configureTestingModule({
      imports: [MainLayoutComponent],
      providers: [
        provideRouter([]),
        provideIcons({ lucideLayoutDashboard, lucidePanelLeftClose, lucidePanelLeftOpen }),
        { provide: FetchService, useValue: fetchService },
      ],
    }).compileComponents();

    const fixture = TestBed.createComponent(MainLayoutComponent);
    fixture.detectChanges();

    expect(fetchService.get).toHaveBeenCalledWith('/formdata/sidebar');
    expect(fixture.nativeElement.textContent).toContain('Commerce Admin');
    expect(fixture.nativeElement.textContent).toContain('Dashboard');

    const toggle = fixture.nativeElement.querySelector(
      'button[aria-label="Collapse sidebar"]',
    ) as HTMLButtonElement;
    expect(toggle.querySelector('svg')).toBeTruthy();
    toggle.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.admin-shell--collapsed')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('button[aria-label="Expand sidebar"]')).toBeTruthy();
  });
});
