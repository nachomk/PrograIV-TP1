import { ChangeDetectorRef, Component, ElementRef, OnInit, QueryList, ViewChildren, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { JuegoActivable } from '../../clases/juego-activable';
import { Puntajes } from '../../services/puntaje';
import { Supabase } from '../../services/supabase';

const LONGITUD_NUMERO = 5;
const MAX_INTENTOS = 6;

type EstadoCelda = 'correcto' | 'presente' | 'ausente';

interface FilaIntento {
  digitos: number[];
  estados: EstadoCelda[];
}

@Component({
  selector: 'app-numberdle',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './numberdle.html',
  styleUrl: './numberdle.css',
})
export class Numberdle implements OnInit, JuegoActivable {
  private readonly puntajes = inject(Puntajes);
  private readonly supabase = inject(Supabase);
  private readonly cdr = inject(ChangeDetectorRef);
  @ViewChildren('inputDigito') private inputsDigitos!: QueryList<ElementRef<HTMLInputElement>>

  protected readonly longitud = LONGITUD_NUMERO;
  protected readonly maxIntentos = MAX_INTENTOS;
  protected readonly indicesDigitos = Array.from(
    { length: LONGITUD_NUMERO },
    (_, i) => i
  );

  protected numeroSecreto: number[] = [];
  protected intentos: FilaIntento[] = [];
  protected entradaActual = Array(LONGITUD_NUMERO).fill('');
  protected partidaTerminada = false;
  protected gano = false;
  protected mensaje = '';
  protected puntosObtenidos = 0;
  protected tiempoSegundos = 0;
  protected errorEntrada = '';

  private tiempoInicio = 0;

  ngOnInit(): void {
    this.iniciarPartida();
  }

  partidaActiva(): boolean {
    return !this.partidaTerminada;
  }

  protected iniciarPartida(): void {
    this.numeroSecreto = Array.from({ length: LONGITUD_NUMERO }, () =>
      Math.floor(Math.random() * 10)
    );
    this.intentos = [];
    this.entradaActual = Array(LONGITUD_NUMERO).fill('');
    this.partidaTerminada = false;
    this.gano = false;
    this.mensaje = '';
    this.puntosObtenidos = 0;
    this.tiempoSegundos = 0;
    this.errorEntrada = '';
    this.tiempoInicio = Date.now();
    this.cdr.detectChanges();
  }

  protected confirmarIntento(): void {
    if (this.partidaTerminada) return;

    const intento = this.entradaActual.map((d) => d.trim());

    if (intento.some((d) => d === '' || !/^\d$/.test(d))) {
      this.errorEntrada = `Ingresá ${LONGITUD_NUMERO} dígitos (0 al 9).`;
      return;
    }

    this.errorEntrada = '';
    const digitos = intento.map((d) => Number(d));
    const estados = this.evaluarIntento(this.numeroSecreto, digitos);

    this.intentos.push({ digitos, estados });

    const esGanador = digitos.every((d, i) => d === this.numeroSecreto[i]);

    if (esGanador) {
      this.finalizarPartida(true);
      return;
    }

    if (this.intentos.length >= MAX_INTENTOS) {
      this.finalizarPartida(false);
      return;
    }

    this.entradaActual = Array(LONGITUD_NUMERO).fill('');

    this.cdr.detectChanges();
    this.focusearInput(0);

  }

  protected onDigitoInput(indice: number, event: Event): void {
    const input = event.target as HTMLInputElement;
    const valor = input.value.replace(/\D/g, '').slice(-1);
    this.entradaActual[indice] = valor;
    input.value = valor;
    if (valor && indice < LONGITUD_NUMERO - 1) {
      this.focusearInput(indice + 1);
    }
  }
  protected onDigitoKeydown(indice: number, event: KeyboardEvent): void {
    if (event.key !== 'Backspace') return;
    const input = event.target as HTMLInputElement;
    if (input.value) return;
    if (indice > 0) {
      event.preventDefault();
      this.entradaActual[indice - 1] = '';
      const prev = this.inputsDigitos.toArray()[indice - 1]?.nativeElement;
      if (prev) prev.value = '';
      this.focusearInput(indice - 1);
    }
  }
  private focusearInput(indice: number): void {
    const inputs = this.inputsDigitos?.toArray();
    if (!inputs?.length) return;
    const i = Math.max(0, Math.min(indice, inputs.length - 1));
    inputs[i].nativeElement.focus();
  }

  private evaluarIntento(secreto: number[], intento: number[]): EstadoCelda[] {
    const estados: EstadoCelda[] = Array(LONGITUD_NUMERO).fill('ausente');
    const usadoSecreto = Array(LONGITUD_NUMERO).fill(false);
    const usadoIntento = Array(LONGITUD_NUMERO).fill(false);

    for (let i = 0; i < LONGITUD_NUMERO; i++) {
      if (intento[i] === secreto[i]) {
        estados[i] = 'correcto';
        usadoSecreto[i] = true;
        usadoIntento[i] = true;
      }
    }

    for (let i = 0; i < LONGITUD_NUMERO; i++) {
      if (usadoIntento[i]) continue;
      for (let j = 0; j < LONGITUD_NUMERO; j++) {
        if (!usadoSecreto[j] && intento[i] === secreto[j]) {
          estados[i] = 'presente';
          usadoSecreto[j] = true;
          break;
        }
      }
    }

    return estados;
  }

  private async finalizarPartida(gano: boolean): Promise<void> {
    this.partidaTerminada = true;
    this.gano = gano;
    this.tiempoSegundos = Math.floor((Date.now() - this.tiempoInicio) / 1000);
    this.puntosObtenidos = gano ? MAX_INTENTOS + 1 - this.intentos.length : 0;

    this.mensaje = gano
      ? `¡Ganaste en ${this.intentos.length} intento(s)!`
      : `Perdiste. El número era ${this.numeroSecreto.join('')}.`;

    const usuario = this.supabase.obtenerUsuarioActual();
    if (!usuario?.email) {
      this.cdr.detectChanges();
      return;
    }

    await this.puntajes.guardar({
      email_usuario: usuario.email,
      juego: 'numberdle',
      puntos: this.puntosObtenidos,
      tiempo_segundos: this.tiempoSegundos,
    });

    this.cdr.detectChanges();
  }
}