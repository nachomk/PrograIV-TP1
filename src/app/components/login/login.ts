import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Supabase } from '../../services/supabase';

@Component({
  selector: 'app-login',
  imports: [
    RouterLink,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  private readonly supabase = inject(Supabase);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  protected cargando = false;

  protected readonly loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    clave: new FormControl('', [Validators.required, Validators.minLength(6)]),
  });

  protected get email() {
    return this.loginForm.get('email');
  }

  protected get clave() {
    return this.loginForm.get('clave');
  }

  protected async enviar(): Promise<void> {
    this.loginForm.markAllAsTouched();
    if (this.loginForm.invalid) return;

    const correo = this.loginForm.value.email!;
    const clave = this.loginForm.value.clave!;

    await this.iniciarSesionConCredenciales(correo, clave);
  }

  protected async loginRapido(correo: string, clave: string): Promise<void> {
    this.loginForm.patchValue({ email: correo, clave: clave });
    await this.iniciarSesionConCredenciales(correo, clave);
  }

  private async iniciarSesionConCredenciales(correo: string, clave: string): Promise<void> {
    this.cargando = true;

    const { data, error } = await this.supabase.iniciarSesion(correo, clave);

    this.cargando = false;

    if (error) {
      this.mostrarError(error.message);
      return;
    }

    this.snackBar.open(`Bienvenido, ${data.user?.email}`, 'Cerrar', {
      duration: 3000,
    });
    this.router.navigate(['/']);
  }

  private mostrarError(mensajeOriginal: string): void {
    let mensaje = 'No se pudo iniciar sesión. Intentá de nuevo.';

    if (mensajeOriginal.includes('Invalid login credentials')) {
      mensaje = 'Correo o contraseña incorrectos.';
    } else if (mensajeOriginal.includes('Email not confirmed')) {
      mensaje = 'Tenés que confirmar tu correo antes de iniciar sesión.';
    } else if (mensajeOriginal.includes('rate limit')) {
      mensaje = 'Demasiados intentos. Esperá un momento.';
    }

    this.snackBar.open(mensaje, 'Cerrar', {
      duration: 4000,
      panelClass: ['snackbar-error'],
    });
  }
}