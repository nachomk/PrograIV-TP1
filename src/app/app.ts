import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NavBar } from './components/nav-bar/nav-bar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, FormsModule, NavBar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'Sala de Juegos';
}
