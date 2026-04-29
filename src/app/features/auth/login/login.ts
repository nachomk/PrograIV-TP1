import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { environment } from '../../../../environments/environments';
@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly cdr = inject(ChangeDetectorRef);

  email = '';
  password = '';
  errorMessage = '';
  loading = false;

  readonly quickUsers = environment.quickLoginUsers;

  async onSubmit(): Promise<void> {
    if (!this.email || !this.password) return;
    this.loading = true;
    this.errorMessage = '';

    const { error } = await this.authService.signIn(this.email, this.password);

    if (error) {
      this.errorMessage = 'Correo o contraseña incorrectos.';
      this.loading = false;
      this.cdr.markForCheck();
    } else {
      this.router.navigate(['/home']);
    }
  }

  async quickLogin(email: string, password: string): Promise<void> {
    this.email = email;
    this.password = password;
    await this.onSubmit();
  }
}