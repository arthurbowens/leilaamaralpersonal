import { Routes } from '@angular/router';

import { PaginaInicio } from './paginas/inicio/pagina-inicio';

export const routes: Routes = [
  { path: '', component: PaginaInicio, pathMatch: 'full' },
  { path: '**', redirectTo: '' },
];
