import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { Observable, catchError, of } from 'rxjs';
import { Github } from '../../services/github';
import { GithubUser } from '../../clases/github-user';

@Component({
  selector: 'app-quien-soy',
  imports: [
    CommonModule,
    MatCardModule,
    MatProgressSpinnerModule,
    MatIconModule,
    MatButtonModule,
    MatDividerModule,
  ],
  templateUrl: './quien-soy.html',
  styleUrl: './quien-soy.css',
})
export class QuienSoy implements OnInit {
  user$!: Observable<GithubUser | null>;
  errorMensaje = '';

  private readonly username = 'nachomk';

  constructor(private githubService: Github) {}

  ngOnInit(): void {
    this.user$ = this.githubService.getUser(this.username).pipe(
      catchError((err) => {
        console.error('Error al traer usuario de GitHub:', err);
        this.errorMensaje = 'No se pudo cargar la información desde GitHub.';
        return of(null);
      }),
    );
  }
}