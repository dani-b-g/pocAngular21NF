import { Route } from '@angular/router';
import { DASHBOARD_ROUTES } from './dashboard/dashboard.routes';

export const appRoutes: Route[] = [
  {
    path: '',
    children: DASHBOARD_ROUTES,
  },
];
