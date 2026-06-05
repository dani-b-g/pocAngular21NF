import { loadRemoteModule } from '@angular-architects/native-federation-v4';
import { Route } from '@angular/router';

export const appRoutes: Route[] = [
  {
    path: 'dashboard',
    loadChildren: () =>
      loadRemoteModule({
        remoteEntry: 'http://localhost:4201/remoteEntry.json',
        remoteName: 'mfeDashboard',
        exposedModule: './routes',
      }).then((m) => m.DASHBOARD_ROUTES),
  },
  {
    path: 'users',
    loadChildren: () =>
      loadRemoteModule({
        remoteEntry: 'http://localhost:4202/remoteEntry.json',
        remoteName: 'mfeUsers',
        exposedModule: './routes',
      }).then((m) => m.USERS_ROUTES),
  },
  {
    path: '',
    redirectTo: 'dashboard',
    pathMatch: 'full',
  },
];
