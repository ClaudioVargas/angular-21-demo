import { Routes } from '@angular/router';
import { PersonajesListComponent } from './components/personajes-list/personajes-list';
import { PersonajeDetalleComponent } from './components/personaje-detalle/personaje-detalle';

export const CHARACTERS_ROUTES: Routes = [
  { path: '', component: PersonajesListComponent },
  { path: ':id', component: PersonajeDetalleComponent }
];
