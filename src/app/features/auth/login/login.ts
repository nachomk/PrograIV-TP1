import { Component } from '@angular/core';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {
  email = '';
  password = '';

  onSubmit(): void {
    // TODO Sprint 2: integrar Supabase auth.signInWithPassword
    console.log('Login submit:', { email: this.email });
  }
}