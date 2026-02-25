import { Routes } from '@angular/router';
import { Home } from './components/home/home';

export const routes: Routes = [
  {
    path: '', redirectTo: 'home', pathMatch: 'full',
  },
  {
    path: 'home',
    loadComponent: () => import('./components/home/home').then(c => c.Home),
  },
  {
    path: 'myschedule',
    loadComponent: () => import('./components/my-schedule/my-schedule').then(c => c.MySchedule),
  },
  {
    path: 'userstable',
    loadComponent: () => import('./components/users-table/users-table').then(c => c.UsersTable),
  },
  {
    path: 'myperformance',
    loadComponent: () => import('./components/my-performance/my-performance').then(c => c.MyPerformance),
  },
  {
    path: 'registrationform',
    loadComponent: () =>
      import('./components/registration-form/registration-form').then((c) => c.RegistrationForm),
  },
];
