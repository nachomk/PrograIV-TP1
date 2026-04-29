import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly cdr = inject(ChangeDetectorRef);

  nombre = '';
  apellido = '';
  edad: number | null = null;
  email = '';
  password = '';
  errorMessage = '';
  loading = false;

  async onSubmit(): Promise<void> {
    if (!this.nombre || !this.apellido || !this.edad || !this.email || !this.password) return;
    this.loading = true;
    this.errorMessage = '';

    const { error } = await this.authService.signUp({
      auth_id: '',
      nombre: this.nombre,
      apellido: this.apellido,
      edad: this.edad,
      email: this.email,
      password: this.password,
    });

    if (error) {
      this.errorMessage = error.includes('already registered')
        ? 'Este correo ya está registrado.'
        : error;
      this.loading = false;
      this.cdr.markForCheck();
    } else {
      this.router.navigate(['/home']);
    }
  }
}