import { CanDeactivateFn } from '@angular/router';
import { JuegoActivable } from '../clases/juego-activable';
import { inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Alerts } from '../components/alerts/alerts';
import { map } from 'rxjs';

export const juegoActivoGuard: CanDeactivateFn<JuegoActivable> = (
  component,
  currentRoute,
  currentState,
  nextState,
) => {
  if (!component.partidaActiva()) {
    return true;
  }
  const dialog = inject(MatDialog);
  return dialog
    .open(Alerts, {
      width: '380px',
      disableClose: true,
    })
    .afterClosed()
    .pipe(map((salir) => salir === true));
  };