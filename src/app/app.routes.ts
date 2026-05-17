import { Routes } from '@angular/router';
import { authGuard } from './guards/auth-guards';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/home/home').then((m) => m.Home),
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () => import('./components/login/login').then((m) => m.Login),
  },
  {
    path: 'registro',
    loadComponent: () => import('./components/registro/registro').then((m) => m.Registro),
  },
  {
    path: 'quien-soy',
    loadComponent: () => import('./components/quien-soy/quien-soy').then((m) => m.QuienSoy),
    canActivate: [authGuard],
  },
  {
    path: 'juegos',
    loadChildren: () => import('./juegos/juegos.module').then((m) => m.JuegosModule),
    canActivate: [authGuard],
  },
  {
    path: 'chat',
    loadComponent: () => import('./components/chat/chat').then((m) => m.Chat),
    canActivate: [authGuard],
  },
  {
    path: 'resultados',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./components/resultados/resultados')
        .then(c => c.Resultados)
  },
  {
    path: '**',
    loadComponent: () => import('./components/error/error').then((m) => m.Error),
  },
];