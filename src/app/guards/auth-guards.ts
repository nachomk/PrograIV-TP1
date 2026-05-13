import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Supabase } from '../services/supabase';

export const authGuard: CanActivateFn = async (route, state) => {
  const supabase = inject(Supabase);
  const router = inject(Router);

  const sesion = await supabase.obtenerSesionActual();

  if (sesion?.user) {
    return true;
  } else {
    router.navigate(['/login']);
    return false;
  }
};