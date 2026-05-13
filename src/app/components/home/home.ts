import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Supabase } from '../../services/supabase';
import { Usuario } from '../../clases/usuario';

@Component({
  selector: 'app-home',
  imports: [
    CommonModule,
    RouterLink,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
  private readonly supabase = inject(Supabase);
  private readonly snackBar = inject(MatSnackBar);
  private readonly cdr = inject(ChangeDetectorRef);
  
  protected readonly sesion$ = this.supabase.sesion$;
  protected usuarioInfo: Usuario | null = null;

  protected readonly juegos = [
    { nombre: 'Ahorcado', icono: 'spellcheck', descripcion: 'Adiviná la palabra antes de quedarte sin intentos.', ruta: '/juegos/ahorcado', disponible: true },
    { nombre: 'Mayor o Menor', icono: 'casino', descripcion: 'Predecí si la próxima carta es mayor o menor.', ruta: '/juegos/mayor-menor', disponible: true },
    { nombre: 'Preguntados', icono: 'quiz', descripcion: 'Respondé preguntas de cultura general. (Sprint 4)', ruta: '/juegos/preguntados', disponible: false },
    { nombre: 'Numberdle', icono: 'pin', descripcion: 'Mi juego propio: un Wordle con números. (Sprint 4)', ruta: '/juegos/numberdle', disponible: false },
  ];

  async ngOnInit(): Promise<void> {
    this.sesion$.subscribe(async (sesion) => {
      if (sesion?.user?.email) {
        const { data } = await this.supabase.obtenerUsuarioPorEmail(sesion.user.email);
        this.usuarioInfo = data as Usuario | null;
      } else {
        this.usuarioInfo = null;
      }
      this.cdr.detectChanges();
    });
  }

  protected async cerrarSesion(): Promise<void> {
    await this.supabase.cerrarSesion();
    this.snackBar.open('Sesión cerrada. ¡Hasta pronto!', 'Cerrar', { duration: 3000 });
  }
}