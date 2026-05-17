import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialogModule,
  MatDialogRef,
} from '@angular/material/dialog';

export interface AlertaDialogData {
  titulo?: string;
  mensaje?: string;
  textoQuedarse?: string;
  textoSalir?: string;
}

@Component({
  selector: 'app-alerts',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule],
  templateUrl: './alerts.html',
  styleUrl: './alerts.css',
})
export class Alerts {
  private readonly dialogRef = inject(MatDialogRef<Alerts>);
  readonly data = inject<AlertaDialogData>(MAT_DIALOG_DATA, { optional: true });

  protected readonly titulo = this.data?.titulo ?? 'Partida en curso';
  protected readonly mensaje =
    this.data?.mensaje ??
    'Hay una partida en curso. ¿Querés salir de todos modos?';
  protected readonly textoQuedarse = this.data?.textoQuedarse ?? 'Seguir jugando';
  protected readonly textoSalir = this.data?.textoSalir ?? 'Salir';

  protected quedarse(): void {
    this.dialogRef.close(false);
  }

  protected salir(): void {
    this.dialogRef.close(true);
  }
}