import { CanDeactivateFn } from '@angular/router';
import { JuegoActivable } from '../clases/juego-activable';

export const juegoActivoGuard: CanDeactivateFn<JuegoActivable> = (
  component,
  currentRoute,
  currentState,
  nextState,
) => {
  if (!component.partidaActiva()) {
    return true;
  }
  return confirm('Hay una partida en curso. ¿Querés salir de todos modos?');
};