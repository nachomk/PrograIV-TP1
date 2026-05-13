import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { juegoActivoGuard } from '../guards/juego-activo-guard';
import { Ahorcado } from './ahorcado/ahorcado';
import { MayorMenor } from './mayor-menor/mayor-menor';

const routes: Routes = [
  {
    path: 'ahorcado',
    component: Ahorcado,
    canDeactivate: [juegoActivoGuard],
  },
  {
    path: 'mayor-menor',
    component: MayorMenor,
    canDeactivate: [juegoActivoGuard],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class JuegosRoutingModule {}