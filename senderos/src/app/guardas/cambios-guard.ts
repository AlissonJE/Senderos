import { CanDeactivateFn } from '@angular/router';
import { Planear } from '../paginas/detalle-sendero/planear/planear';

export const cambiosGuard: CanDeactivateFn<Planear> = (component) => {
  return component.tieneCambios()
    ? confirm('Tienes cambios sin guardar. ¿Seguro que quieres salir?')
    : true;
};
