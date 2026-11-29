import type { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./paginas/pestanas/pestanas.routes').then((m) => m.routes),
  },
];
