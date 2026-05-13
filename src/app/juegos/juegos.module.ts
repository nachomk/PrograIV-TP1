import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { JuegosRoutingModule } from './juegos-routing-module';
import { Ahorcado } from './ahorcado/ahorcado';
import { MayorMenor } from './mayor-menor/mayor-menor';
@NgModule({
  declarations: [Ahorcado, MayorMenor],
  imports: [
    CommonModule,
    JuegosRoutingModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
  ],
})
export class JuegosModule {}