import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Supabase } from '../../services/supabase';
import { Usuario } from '../../clases/usuario';

@Component({
  selector: 'app-nav-bar',
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './nav-bar.html',
  styleUrl: './nav-bar.css',
})
export class NavBar implements OnInit {
  private readonly supabase = inject(Supabase);
  private readonly cdr = inject(ChangeDetectorRef);
  
  protected readonly sesion$ = this.supabase.sesion$;
  protected usuarioInfo: Usuario | null = null;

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
  }
}