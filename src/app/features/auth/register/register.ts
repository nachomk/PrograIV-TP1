import { Component } from '@angular/core';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  nombre = '';
  apellido = '';
  edad: number | null = null;
  email = '';
  password = '';

  onSubmit(): void {
    // TODO Sprint 2: integrar Supabase auth.signUp + insert en tabla users-data
    console.log('Register submit:', {
      nombre: this.nombre,
      apellido: this.apellido,
      edad: this.edad,
      email: this.email,
    });
  }
}