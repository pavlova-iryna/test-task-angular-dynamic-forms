import type { Route } from '@angular/router';

import { RegistrationFormComponent } from './registration-form/registration-form.component';

export const REGISTRATION_ROUTES: Route[] = [
  {
    component: RegistrationFormComponent,
    path: '',
  },
];
