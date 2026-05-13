import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Supabase } from '../../services/supabase';
import { Puntajes } from '../../services/puntaje';
import { JuegoActivable } from '../../clases/juego-activable';
import { Carta } from '../../clases/carta';
import { Cartas } from '../../services/carta';

@Component({
  selector: 'app-mayor-menor',
  standalone: false,
  templateUrl: './mayor-menor.html',
  styleUrl: './mayor-menor.css',
})
export class MayorMenor implements OnInit, JuegoActivable {
  protected deckId = '';
  protected cartaActual: Carta | null = null;
  protected cartasRestantes = 0;
  protected aciertos = 0;
  protected partidaTerminada = false;
  protected gano = false;
  protected cargando = false;
  protected mensaje = '';

  constructor(
    private readonly cartas: Cartas,
    private readonly supabase: Supabase,
    private readonly puntajes: Puntajes,
    private readonly cdr: ChangeDetectorRef,
  ) {}

  ngOnInit(): void {
    this.iniciarPartida();
  }

  protected iniciarPartida(): void {
    this.aciertos = 0;
    this.partidaTerminada = false;
    this.gano = false;
    this.mensaje = '';
    this.cargando = true;
    this.cartaActual = null;

    this.cartas.crearMazo().subscribe((mazo) => {
      this.deckId = mazo.deck_id;
      this.cartasRestantes = mazo.remaining;
      this.sacarPrimeraCarta();
    });
  }

  private sacarPrimeraCarta(): void {
    this.cartas.sacarCarta(this.deckId).subscribe((res) => {
      this.cartaActual = res.cards[0];
      this.cartasRestantes = res.remaining;
      this.cargando = false;
      this.cdr.detectChanges();
    });
  }

  protected predecir(prediccion: 'mayor' | 'menor'): void {
    if (this.partidaTerminada || this.cargando || !this.cartaActual) return;
    this.cargando = true;

    const valorActual = this.valorNumerico(this.cartaActual.value);

    this.cartas.sacarCarta(this.deckId).subscribe((res) => {
        const cartaNueva = res.cards[0];
        const valorNuevo = this.valorNumerico(cartaNueva.value);
        this.cartasRestantes = res.remaining;
        this.cargando = false;
      
        const acerto =
          (prediccion === 'mayor' && valorNuevo >= valorActual) ||
          (prediccion === 'menor' && valorNuevo <= valorActual);
      
        this.cartaActual = cartaNueva;
      
        if (acerto) {
          this.aciertos++;
          this.mensaje = `¡Acertaste! Era ${cartaNueva.value}`;
          if (this.cartasRestantes === 0) {
            this.terminarPartida(true);
          }
        } else {
          this.mensaje = `Fallaste. Era ${cartaNueva.value}`;
          this.terminarPartida(false);
        }
        this.cdr.detectChanges();
      });
  }

  partidaActiva(): boolean {
    return !this.partidaTerminada;
  }

  private valorNumerico(valor: string): number {
    switch (valor) {
      case 'ACE': return 1;
      case 'JACK': return 11;
      case 'QUEEN': return 12;
      case 'KING': return 13;
      default: return parseInt(valor, 10);
    }
  }

  private async terminarPartida(gano: boolean): Promise<void> {
    this.partidaTerminada = true;
    this.gano = gano;

    const usuario = this.supabase.obtenerUsuarioActual();
    if (!usuario?.email) return;

    await this.puntajes.guardar({
      email_usuario: usuario.email,
      juego: 'mayor-menor',
      puntos: this.aciertos,
    });
  }
}