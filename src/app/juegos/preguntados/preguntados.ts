import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { JuegoActivable } from '../../clases/juego-activable';
import { PreguntaTrivia, OpcionTrivia } from '../../clases/pregunta-trivia';
import { Trivia } from '../../services/trivia';
import { Puntajes } from '../../services/puntaje';
import { Supabase } from '../../services/supabase';

const CANTIDAD_PREGUNTAS = 10;

@Component({
    selector: 'app-preguntados',
    standalone: true,
    imports: [
        CommonModule,
        MatCardModule,
        MatButtonModule,
        MatIconModule,
        MatProgressBarModule,
    ],
    templateUrl: './preguntados.html',
    styleUrl: './preguntados.css',
})
export class Preguntados implements OnInit, JuegoActivable {
    private readonly trivia = inject(Trivia);
    private readonly puntajes = inject(Puntajes);
    private readonly supabase = inject(Supabase);
    private readonly cdr = inject(ChangeDetectorRef);

    protected cargando = true;
    protected error = '';
    protected preguntas: PreguntaTrivia[] = [];
    protected indiceActual = 0;
    protected opciones: OpcionTrivia[] = [];
    protected aciertos = 0;
    protected partidaTerminada = false;
    protected respondio = false;
    protected mensaje = '';
    protected opcionSeleccionada: OpcionTrivia | null = null;

    private readonly categoriasEs: Record<string, string> = {
      history: 'Historia',
      entertainment: 'Entretenimiento',
      'sports&leisure': 'Deportes y ocio',
      'science&nature': 'Ciencia y naturaleza',
      geography: 'Geografía',
      'arts&literature': 'Arte y literatura',
    };

    ngOnInit(): void {
        this.cargarPreguntas();
    }

    partidaActiva(): boolean {
        return !this.partidaTerminada && this.preguntas.length > 0;
    }

    protected get preguntaActual(): PreguntaTrivia | null {
        return this.preguntas[this.indiceActual] ?? null;
    }

    protected get progreso(): number {
        if (this.preguntas.length === 0) return 0;
        return ((this.indiceActual) / this.preguntas.length) * 100;
    }

    protected traducirCategoria(categoria: string): string {
        return this.categoriasEs[categoria] ?? categoria;
     }

    private cargarPreguntas(): void {
        this.cargando = true;
        this.error = '';

        this.trivia.obtenerPreguntas(CANTIDAD_PREGUNTAS).subscribe({
            next: (data) => {
                this.preguntas = data;
                this.indiceActual = 0;
                this.aciertos = 0;
                this.partidaTerminada = false;
                this.armarOpciones();
                this.cargando = false;
                this.cdr.detectChanges();
            },
            error: () => {
                this.error = 'No se pudieron cargar las preguntas. Revisá la API key o tu conexión.';
                this.cargando = false;
                this.cdr.detectChanges();
            },
        });
    }

    private armarOpciones(): void {
        const pregunta = this.preguntaActual;
        if (!pregunta) return;

        const opciones: OpcionTrivia[] = [
            { texto: pregunta.correctAnswers, esCorrecta: true },
            ...pregunta.incorrectAnswers.map((texto) => ({
              texto,
              esCorrecta: false,
            })),
          ];

          this.opciones = this.mezclar(opciones);
          this.respondio = false;
          this.opcionSeleccionada = null;
      }

    protected elegirOpcion(opcion: OpcionTrivia): void {
        if (this.partidaTerminada || this.respondio) return;
        this.respondio = true;
        this.opcionSeleccionada = opcion;
        if (opcion.esCorrecta) {
          this.aciertos++;
        }
        setTimeout(() => {
          if (this.indiceActual >= this.preguntas.length - 1) {
            this.finalizarPartida();
          } else {
            this.indiceActual++;
            this.armarOpciones();
            this.cdr.detectChanges();
          }
        }, 1800);
     }

    private async finalizarPartida(): Promise<void> {
        this.partidaTerminada = true;
        this.mensaje = `Partida terminada. Acertaste ${this.aciertos} de ${this.preguntas.length}.`;

        const usuario = this.supabase.obtenerUsuarioActual();
        if (!usuario?.email) {
            this.cdr.detectChanges();
            return;
        }

        await this.puntajes.guardar({
            email_usuario: usuario.email,
            juego: 'preguntados',
            puntos: this.aciertos,
            tiempo_segundos: null,
        });

        this.cdr.detectChanges();
    }

    private mezclar<T>(lista: T[]): T[] {
        const copia = [...lista];
        for (let i = copia.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copia[i], copia[j]] = [copia[j], copia[i]];
        }
        return copia;
    }

    protected claseOpcion(opcion: OpcionTrivia): string {
        if (!this.respondio) return '';
        if (opcion.esCorrecta) {
          return 'preguntados__boton--correcta';
        }
        if (this.opcionSeleccionada?.texto === opcion.texto) {
          return 'preguntados__boton--incorrecta';
        }
        return '';
      }
}