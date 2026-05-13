import { Injectable, inject } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Supabase } from './supabase';
import { MensajeChat } from '../clases/mensaje-chat';

@Injectable({ providedIn: 'root' })
export class Chat {
  private readonly supabase = inject(Supabase);

  private readonly mensajesSubject = new BehaviorSubject<MensajeChat[]>([]);
  readonly mensajes$: Observable<MensajeChat[]> = this.mensajesSubject.asObservable();

  private inicializado = false;

  async inicializar(): Promise<void> {
    if (this.inicializado) return;
    this.inicializado = true;
  
    const { data, error } = await this.supabase.clienteSupabase
      .from('chatTabla')
      .select('*')
      .order('fecha', { ascending: true });
  
    console.log('[Chat] histórico cargado:', { data, error });
  
    if (data) {
      this.mensajesSubject.next(data as MensajeChat[]);
    }
  
    this.supabase.clienteSupabase
      .channel('public:chatTabla')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'chattabla' },
        (payload) => {
          console.log('[Chat] mensaje recibido por Realtime:', payload.new);
          const nuevo = payload.new as MensajeChat;
          this.mensajesSubject.next([...this.mensajesSubject.value, nuevo]);
        },
      )
      .subscribe((estado) => {
        console.log('[Chat] estado del canal Realtime:', estado);
      });
  }

  async enviar(mensaje: string, emailUsuario: string, nombreUsuario: string): Promise<void> {
    await this.supabase.clienteSupabase.from('chatTabla').insert([
      {
        email_usuario: emailUsuario,
        nombre_usuario: nombreUsuario,
        mensaje,
      },
    ]);
  }
}