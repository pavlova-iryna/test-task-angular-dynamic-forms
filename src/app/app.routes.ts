import type { Route } from '@angular/router';

export const ROUTES: Route[] = [
  {
    loadChildren: () => import('../../libs/registration/feature-form/src/registration.routes').then((m) => m.REGISTRATION_ROUTES),
    path: 'register',
  },
  {
    path: '',
    pathMatch: 'full',
    redirectTo: '/register',
  },
];
