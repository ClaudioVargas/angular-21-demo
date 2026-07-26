import { Routes } from '@angular/router';
import { EpisodiosListComponent } from './components/episodios-list/episodios-list';
import { EpisodioDetalleComponent } from './components/episodio-detalle/episodio-detalle';

export const EPISODES_ROUTES: Routes = [
  { path: '', component: EpisodiosListComponent },
  { path: ':id', component: EpisodioDetalleComponent }
];
