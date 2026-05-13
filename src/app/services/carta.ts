import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RespuestaMazo, RespuestaCarta } from '../clases/carta';

@Injectable({ providedIn: 'root' })
export class Cartas {
  private readonly http = inject(HttpClient);
  private readonly base = 'https://deckofcardsapi.com/api/deck';

  crearMazo(): Observable<RespuestaMazo> {
    return this.http.get<RespuestaMazo>(`${this.base}/new/shuffle/?deck_count=1`);
  }

  sacarCarta(deckId: string): Observable<RespuestaCarta> {
    return this.http.get<RespuestaCarta>(`${this.base}/${deckId}/draw/?count=1`);
  }
}