import { Routes } from '@angular/router';
import { Lista } from './lista/lista';
import { Formulario } from './formulario/formulario';

// 5
export const routes: Routes = [
  { path: '', component: Lista },
  { path: 'novo', component: Formulario },
  { path: 'editar/:id', component: Formulario },
  { path: '**', redirectTo: '' },
];
