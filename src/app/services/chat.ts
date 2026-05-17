import { Injectable, inject, signal } from '@angular/core';
import { Supabase } from './supabase';
import { MensajeChat } from '../clases/mensaje-chat';

@Injectable({ providedIn: 'root' })
export class Chat {
  private readonly supabase = inject(Supabase);

  private readonly mensajesSignal = signal<MensajeChat[]>([]);
  readonly mensajes = this.mensajesSignal.asReadonly();

  private inicializado = false;

  async inicializar(): Promise<void> {
    if (this.inicializado) return;
    this.inicializado = true;

    const { data } = await this.supabase.clienteSupabase
      .from('chatTabla')
      .select('*')
      .order('fecha', { ascending: true });

    if (data) {
      this.mensajesSignal.set(data as MensajeChat[]);
    }

    this.supabase.clienteSupabase
      .channel('public:chatTabla')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'chattabla' },
        (payload) => {
          const nuevo = payload.new as MensajeChat;
          this.mensajesSignal.update((lista) =>
            lista.some((m) => m.id === nuevo.id) ? lista : [...lista, nuevo],
          );
        },
      )
      .subscribe();
  }

  async enviar(
    mensaje: string,
    emailUsuario: string,
    nombreUsuario: string,
  ): Promise<void> {
    const { data, error } = await this.supabase.clienteSupabase
      .from('chatTabla')
      .insert([
        {
          email_usuario: emailUsuario,
          nombre_usuario: nombreUsuario,
          mensaje,
        },
      ])
      .select()
      .single();
  
    if (error) {
      console.error('[Chat] error al enviar:', error);
      return;
    }
  
    if (data) {
      const nuevo = data as MensajeChat;
      this.mensajesSignal.update((lista) =>
        lista.some((m) => m.id === nuevo.id) ? lista : [...lista, nuevo],
      );
    }
  }
}