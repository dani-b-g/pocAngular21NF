import { Route } from '@angular/router';
import { USERS_ROUTES } from './users/users.routes';

export const appRoutes: Route[] = [
  {
    path: '',
    children: USERS_ROUTES,
  },
];
