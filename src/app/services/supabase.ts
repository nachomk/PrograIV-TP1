import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import {
  createClient,
  Session,
  SupabaseClient,
  User,
} from '@supabase/supabase-js';
import { BehaviorSubject, Observable } from 'rxjs';
import { Usuario } from '../clases/usuario';

@Injectable({
  providedIn: 'root',
})
export class Supabase {
  clienteSupabase: SupabaseClient;

  private readonly sesionSubject = new BehaviorSubject<Session | null>(null);
  readonly sesion$: Observable<Session | null> = this.sesionSubject.asObservable();
  private readonly usuarioSubject = new BehaviorSubject<Usuario | null>(null);
  readonly usuario$: Observable<Usuario | null> = this.usuarioSubject.asObservable();


  constructor(private router: Router) {
    this.clienteSupabase = createClient(
      'https://rsadafwpbfbyozlzdcen.supabase.co',
      'sb_publishable_xZKrnjwMpw24a7FDleoLeg_vHbyHlaN',
    );
    this.clienteSupabase.auth.getSession().then(({ data }) => {
      this.sesionSubject.next(data.session);
    });
    this.clienteSupabase.auth.onAuthStateChange((_event, session) => {
      this.sesionSubject.next(session);
    });
    this.sesion$.subscribe(async (sesion) => {
      if (sesion?.user?.email) {
        const { data, error } = await this.obtenerUsuarioPorEmail(sesion.user.email);
        if (error) console.error('[Supabase] error obteniendo usuario:', error);
        this.usuarioSubject.next(data as Usuario | null);
      } else {
        this.usuarioSubject.next(null);
      }
    });
  }

  // ─── AUTH ────────────────────────────────────────────────────────────

  registrar(correo: string, clave: string) {
    return this.clienteSupabase.auth.signUp({
      email: correo,
      password: clave,
    });
  }

  iniciarSesion(correo: string, clave: string) {
    return this.clienteSupabase.auth.signInWithPassword({
      email: correo,
      password: clave,
    });
  }

  async cerrarSesion(): Promise<void> {
    await this.clienteSupabase.auth.signOut();
    this.router.navigate(['/']);
  }

  obtenerUsuarioActual(): User | null {
    return this.sesionSubject.value?.user ?? null;
  }

  async obtenerSesionActual(): Promise<Session | null> {
    const { data } = await this.clienteSupabase.auth.getSession();
    return data.session;
  }

  // ─── BASE DE DATOS ──────────────────────────────────────────────────

  guardarDatosUsuario(
    correo: string,
    nombre: string,
    apellido: string,
    edad: number,
  ) {
    return this.clienteSupabase.from('usuariosTabla').insert([
      { email: correo, nombre, apellido, edad },
    ]);
  }

  obtenerDatosUsuario() {
    return this.clienteSupabase.from('usuariosTabla').select('*');
  }

  // TODO: pribar nuevamente porque no recupera correctamente los usuariso por emial
  obtenerUsuarioPorEmail(correo: string) {
    return this.clienteSupabase
      .from('usuariosTabla')
      .select('*')
      .eq('email', correo)
      .maybeSingle();
  }
}