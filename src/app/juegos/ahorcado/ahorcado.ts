import { Component } from '@angular/core';
import { Supabase } from '../../services/supabase';
import { Puntajes } from '../../services/puntaje';
import { JuegoActivable } from '../../clases/juego-activable';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

const PALABRAS = [
  'ANGULAR', 'PROGRAMA', 'COMPUTADORA', 'TECLADO', 'PANTALLA',
  'ESCUELA', 'AMIGO', 'JUEGO', 'LIBRO', 'CIUDAD',
];

const MAX_ERRORES = 6;

@Component({
  selector: 'app-ahorcado',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule],
  templateUrl: './ahorcado.html',
  styleUrl: './ahorcado.css',
})
export class Ahorcado implements JuegoActivable {
  protected readonly abecedario = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'.split('');
  protected readonly maxErrores = MAX_ERRORES;
  protected readonly vidasArray = Array.from({ length: MAX_ERRORES }, (_, i) => i);
  protected puntosPartida = 0;

  protected palabra = '';
  protected letrasReveladas: string[] = [];
  protected letrasIntentadas = new Set<string>();
  protected errores = 0;
  protected partidaTerminada = false;
  protected gano = false;
  protected tiempoInicio = 0;
  protected tiempoFinSegundos = 0;

  constructor(
    private readonly puntajes: Puntajes,
    private readonly supabase: Supabase,
  ) {
    this.iniciarPartida();
  }

  protected iniciarPartida(): void {
    const indice = Math.floor(Math.random() * PALABRAS.length);
    this.palabra = PALABRAS[indice];
    this.letrasReveladas = this.palabra.split('').map(() => '_');
    this.letrasIntentadas = new Set();
    this.errores = 0;
    this.partidaTerminada = false;
    this.gano = false;
    this.tiempoInicio = Date.now();
    this.tiempoFinSegundos = 0;
    this.puntosPartida = 0;
  }

  protected presionarLetra(letra: string): void {
    if (this.partidaTerminada || this.letrasIntentadas.has(letra)) return;

    this.letrasIntentadas.add(letra);

    if (this.palabra.includes(letra)) {
      this.palabra.split('').forEach((char, idx) => {
        if (char === letra) this.letrasReveladas[idx] = letra;
      });
      if (!this.letrasReveladas.includes('_')) {
        this.terminarPartida(true);
      }
    } else {
      this.errores++;
      if (this.errores >= MAX_ERRORES) {
        this.terminarPartida(false);
      }
    }
  }

  protected letraFueIntentada(letra: string): boolean {
    return this.letrasIntentadas.has(letra);
  }

  partidaActiva(): boolean {
    return !this.partidaTerminada;
  }

  private async terminarPartida(gano: boolean): Promise<void> {
    this.partidaTerminada = true;
    this.gano = gano;
    this.tiempoFinSegundos = Math.floor((Date.now() - this.tiempoInicio) / 1000);

    const usuario = this.supabase.obtenerUsuarioActual();
    if (!usuario?.email) return;

    const letrasAcertadas = this.letrasReveladas.filter(l => l !== '_').length;
    this.puntosPartida = gano ? letrasAcertadas : 0;

    await this.puntajes.guardar({
      email_usuario: usuario.email,
      juego: 'ahorcado',
      puntos: this.puntosPartida,
      tiempo_segundos: this.tiempoFinSegundos,
    });
  }
}