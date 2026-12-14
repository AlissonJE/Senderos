import { TestBed } from '@angular/core/testing';
import { Sesion } from './sesion';

describe('Sesion', () => {
  it('inicia y cierra sesión', () => {
    const sesion = TestBed.inject(Sesion);
    expect(sesion.activa()).toBe(false);
    sesion.iniciar('Lucía');
    expect(sesion.activa()).toBe(true);
    expect(sesion.nombre()).toBe('Lucía');
    sesion.cerrar();
    expect(sesion.activa()).toBe(false);
  });
});
