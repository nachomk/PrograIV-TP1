import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { PreguntaTrivia, RespuestaTriviaApi } from '../clases/pregunta-trivia';
import { environment } from '../../environment/environment';
import { TRIVIA_IMAGENES_POR_ID } from '../config/trivia-imagenes';

@Injectable({ providedIn: 'root' })
export class Trivia {
    private readonly http = inject(HttpClient);
    private readonly baseUrl = 'https://api.quiz-contest.xyz/questions';

    private readonly headers = new HttpHeaders({
        Authorization: environment.quizContestApiKey,
    });

    obtenerPreguntas(cantidad = 10, pagina = 1): Observable<PreguntaTrivia[]> {
        const url = `${this.baseUrl}?limit=${cantidad}&page=${pagina}`;
        return this.http.get<RespuestaTriviaApi>(url, { headers: this.headers }).pipe(
          map((respuesta) => respuesta.questions),
          map((preguntas) => this.agregarImagenes(preguntas)),
        );
    }

    private agregarImagenes(preguntas: PreguntaTrivia[]): PreguntaTrivia[] {
        return preguntas.map((p) => ({
          ...p,
          imageUrl: TRIVIA_IMAGENES_POR_ID[p.id],
        }));
      }
}