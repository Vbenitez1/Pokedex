import type { Routes } from '@angular/router';

import { PestanasPage } from './pestanas.page';

export const routes: Routes = [
  {
    path: 'pestanas',
    component: PestanasPage,
    children: [
      {
        path: 'pokemon',
        loadComponent: () => import('../pokemon/pokemon.page').then((m) => m.PokemonPage),
      },
      {
        path: 'tipos',
        loadComponent: () => import('../tipos/tipos.page').then((m) => m.TiposPage),
      },
      {
        path: 'mi-equipo',
        loadComponent: () => import('../mi-equipo/mi-equipo.page').then((m) => m.MiEquipoPage),
      },
      {
        path: '',
        redirectTo: '/pestanas/pokemon',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: '',
    redirectTo: '/pestanas/pokemon',
    pathMatch: 'full',
  },
];
