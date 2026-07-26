import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'episodes',
    loadChildren: () =>
      import('./feature/episodios/episodios.routes').then(m => m.EPISODES_ROUTES)
  },
  {
    path: 'characters',
    loadChildren: () =>
      import('./feature/personajes/personajes.routes').then(m => m.CHARACTERS_ROUTES)
  },
  {
    path: '',
    redirectTo: '/episodes',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: '/episodes'
  }
];