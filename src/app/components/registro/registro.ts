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
  selector: 'app-registro',
  imports: [
    RouterLink,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {
  private readonly supabase = inject(Supabase);
  private readonly router = inject(Router);
  private readonly snackBar = inject(MatSnackBar);

  protected cargando = false;

  protected readonly registroForm = new FormGroup({
    email: new FormControl('', [
      Validators.required,
      Validators.email,
      Validators.maxLength(50),
    ]),
    nombre: new FormControl('', [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(30),
    ]),
    apellido: new FormControl('', [
      Validators.required,
      Validators.minLength(2),
      Validators.maxLength(30),
    ]),
    edad: new FormControl<number | null>(null, [
      Validators.required,
      Validators.min(13),
      Validators.max(120),
    ]),
    clave: new FormControl('', [
      Validators.required,
      Validators.minLength(6),
      Validators.maxLength(50),
    ]),
  });

  protected get email() {
    return this.registroForm.get('email');
  }
  protected get nombre() {
    return this.registroForm.get('nombre');
  }
  protected get apellido() {
    return this.registroForm.get('apellido');
  }
  protected get edad() {
    return this.registroForm.get('edad');
  }
  protected get clave() {
    return this.registroForm.get('clave');
  }

  protected async enviar(): Promise<void> {
    this.registroForm.markAllAsTouched();
    if (this.registroForm.invalid) return;

    this.cargando = true;

    const correo = this.registroForm.value.email!;
    const clave = this.registroForm.value.clave!;
    const nombre = this.registroForm.value.nombre!;
    const apellido = this.registroForm.value.apellido!;
    const edad = this.registroForm.value.edad!;

    const { data, error: errorAuth } = await this.supabase.registrar(correo, clave);

    if (errorAuth) {
      this.cargando = false;
      this.mostrarErrorRegistro(errorAuth.message);
      return;
    }

    if (!data.user) {
      this.cargando = false;
      this.mostrarError('No se pudo crear el usuario. Intentá de nuevo.');
      return;
    }

    const { error: errorTabla } = await this.supabase.guardarDatosUsuario(
      correo,
      nombre,
      apellido,
      edad,
    );

    if (errorTabla) {
      this.cargando = false;
      this.mostrarError('Tu cuenta se creó, pero hubo un error al guardar tus datos.');
      console.error('Error al guardar en usuariosTabla:', errorTabla);
      return;
    }

    const { error: errorLogin } = await this.supabase.iniciarSesion(correo, clave);

    this.cargando = false;

    if (errorLogin) {
      this.mostrarError('Cuenta creada. Por favor iniciá sesión manualmente.');
      this.router.navigate(['/login']);
      return;
    }

    this.snackBar.open(`¡Bienvenido, ${nombre}! Tu cuenta fue creada.`, 'Cerrar', {
      duration: 4000,
    });
    this.router.navigate(['/']);
  }

  private mostrarErrorRegistro(mensajeOriginal: string): void {
    let mensaje = 'No se pudo crear la cuenta. Intentá de nuevo.';

    if (mensajeOriginal.includes('already registered') ||
        mensajeOriginal.includes('User already registered')) {
      mensaje = 'Ya existe una cuenta con ese correo.';
    } else if (mensajeOriginal.includes('Password should be at least')) {
      mensaje = 'La contraseña debe tener al menos 6 caracteres.';
    } else if (mensajeOriginal.includes('Invalid email')) {
      mensaje = 'El correo no es válido.';
    }

    this.mostrarError(mensaje);
  }

  private mostrarError(mensaje: string): void {
    this.snackBar.open(mensaje, 'Cerrar', {
      duration: 4000,
      panelClass: ['snackbar-error'],
    });
  }
}