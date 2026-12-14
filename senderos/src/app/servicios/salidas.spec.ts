import { TestBed } from '@angular/core/testing';
import { Salidas } from './salidas';

describe('Salidas', () => {
  it('agenda una salida', () => {
    const salidas = TestBed.inject(Salidas);
    salidas.agendar({ senderoId: 'canon-viento', responsable: 'Ana', correo: 'ana@club.test', personas: 4 });
    expect(salidas.total()).toBe(1);
  });
});
