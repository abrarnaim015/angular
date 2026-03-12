import { Routes } from '@angular/router';

export const USERS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./users-page.component').then((m) => m.UsersPageComponent),
  },
  {
    path: ':id',
    loadComponent: () =>
      import('./user-detail/user-detail-page.component').then(
        (m) => m.UserDetailPageComponent,
      ),
  },
];

