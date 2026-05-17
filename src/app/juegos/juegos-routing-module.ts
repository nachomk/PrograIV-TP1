import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { juegoActivoGuard } from '../guards/juego-activo-guard';
import { Ahorcado } from './ahorcado/ahorcado';
import { MayorMenor } from './mayor-menor/mayor-menor';

const routes: Routes = [
  {
    path: 'ahorcado',
    loadComponent: () => import('./ahorcado/ahorcado').then((m) => m.Ahorcado),
    canDeactivate: [juegoActivoGuard],
  },
  {
    path: 'mayor-menor',
    loadComponent: () => import('./mayor-menor/mayor-menor').then((m) => m.MayorMenor),
    canDeactivate: [juegoActivoGuard],
  },
  {
    path: 'preguntados',
    loadComponent: () => import('./preguntados/preguntados').then((m) => m.Preguntados),
    canDeactivate: [juegoActivoGuard],
  },
  {
    path: 'numberdle',
    loadComponent: () => import('./numberdle/numberdle').then((m) => m.Numberdle),
    canDeactivate: [juegoActivoGuard],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class JuegosRoutingModule {}