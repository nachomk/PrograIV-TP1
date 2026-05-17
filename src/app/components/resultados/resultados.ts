import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { Puntaje } from '../../clases/puntaje';
import { Puntajes } from '../../services/puntaje';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-resultados',
  imports: [CommonModule, MatCardModule],
  templateUrl: './resultados.html',
  styleUrl: './resultados.css',
})
export class Resultados implements OnInit{
  private readonly puntajesService = inject(Puntajes)
  private readonly cdr = inject(ChangeDetectorRef)

  protected puntajesPorJuego: Record<string, Puntaje[]> = {}

  async ngOnInit(): Promise<void> {
    await this.cargarPuntajes();
  }

  private async cargarPuntajes(): Promise<void> {
    const juegos = ['ahorcado', 'mayor-menor', 'preguntados', 'numberdle'];

    for (const juego of juegos) {
      const puntajes = await this.puntajesService.obtenerPorJuego(juego);

      this.puntajesPorJuego[juego] = puntajes;
    }
    this.cdr.detectChanges();
  }
}
