import { Routes } from '@angular/router';

import { authGuard } from './core/guards/auth.guard';

const lazyAuthComponent = () => import('./pages/auth/auth-flow.page').then((m) => m.AuthFlowPage);
const lazyAuthLayoutComponent = () =>
  import('./layout/auth/auth-layout.component').then((m) => m.AuthLayoutComponent);

const authRoutes: Routes = [
  {
    path: 'auth',
    loadComponent: lazyAuthLayoutComponent,
    canActivate: [authGuard({ requireAuth: false, redirectTo: '/' })],
    children: [
      {
        path: 'login',
        data: { formType: 'login' },
        loadComponent: lazyAuthComponent,
      },
      {
        path: 'registration',
        data: { formType: 'registration' },
        loadComponent: lazyAuthComponent,
      },
      {
        path: 'account-activation/:token',
        data: { formType: 'accountActivation' },
        loadComponent: lazyAuthComponent,
      },
      {
        path: 'resend-activation',
        data: { formType: 'resendActivation' },
        loadComponent: lazyAuthComponent,
      },
      {
        path: 'forgot-password',
        data: { formType: 'forgotPassword' },
        loadComponent: lazyAuthComponent,
      },
      {
        path: 'reset-password/:token',
        data: { formType: 'resetPassword' },
        loadComponent: lazyAuthComponent,
      },
    ],
  },
];

const mainRoutes: Routes = [
  {
    path: '',
    canActivate: [
      authGuard({
        requireAuth: true,
        redirectTo: '/auth/login',
      }),
    ],
    loadComponent: () =>
      import('./layout/main/main-layout.component').then((m) => m.MainLayoutComponent),
    children: [
      {
        path: 'overview',
        data: { formType: 'overview' },
        loadComponent: () => import('./pages/overview/overview.page').then((m) => m.OverviewPage),
      },
      {
        path: 'projects',
        data: { formType: 'projects' },
        loadComponent: () => import('./pages/projects/projects.page').then((m) => m.ProjectsPage),
      },
      {
        path: 'settings',
        data: { formType: 'settings' },
        loadComponent: () => import('./pages/settings/settings.page').then((m) => m.SettingsPage),
      },
      {
        path: 'tasks',
        data: { formType: 'tasks' },
        loadComponent: () => import('./pages/tasks/tasks.page').then((m) => m.TasksPage),
      },
      {
        path: 'calendar',
        data: { formType: 'calendar' },
        loadComponent: () => import('./pages/calendar/calendar.page').then((m) => m.CalendarPage),
      },
      {
        path: 'team',
        data: { formType: 'team' },
        loadComponent: () => import('./pages/team/team.page').then((m) => m.TeamPage),
      },
    ],
  },
];

export const routes: Routes = [...authRoutes, ...mainRoutes];
