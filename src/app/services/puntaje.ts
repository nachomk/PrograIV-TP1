import { Injectable, inject } from '@angular/core';
import { Supabase } from './supabase';
import { Puntaje } from '../clases/puntaje';

@Injectable({ providedIn: 'root' })
export class Puntajes {
  private readonly supabase = inject(Supabase);

  guardar(puntaje: Puntaje) {
    return this.supabase.clienteSupabase
      .from('puntajesTabla')
      .insert([puntaje]);
  }

  obtenerPorJuego(juego: string) {
    return this.supabase.clienteSupabase
      .from('puntajesTabla')
      .select('*')
      .eq('juego', juego)
      .order('puntos', { ascending: false });
  }

  obtenerPorUsuario(email: string) {
    return this.supabase.clienteSupabase
      .from('puntajesTabla')
      .select('*')
      .eq('email_usuario', email)
      .order('fecha', { ascending: false });
  }
}