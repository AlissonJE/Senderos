import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SENDEROS } from '../datos/senderos';
import { Catalogo } from './catalogo';

describe('Catalogo', () => {
  let backend: HttpTestingController;
  let catalogo: Catalogo;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    backend = TestBed.inject(HttpTestingController);
    catalogo = TestBed.inject(Catalogo);
  });

  it('carga los senderos por HTTP', async () => {
    TestBed.tick();
    expect(catalogo.cargando()).toBe(true);
    backend.expectOne('/datos/senderos.json').flush(SENDEROS);
    TestBed.tick();
    await TestBed.inject(ApplicationRef).whenStable();
    expect(catalogo.total()).toBe(4);
    expect(catalogo.porDificultad('media').length).toBe(2);
    expect(catalogo.buscar('canon-viento')?.nombre).toBe('Cañón del Viento');
  });

  it('queda vacío y con error si el servidor falla', async () => {
    TestBed.tick();
    backend
      .expectOne('/datos/senderos.json')
      .flush('boom', { status: 500, statusText: 'Server Error' });
    TestBed.tick();
    await TestBed.inject(ApplicationRef).whenStable();
    expect(catalogo.error()).toBeTruthy();
    expect(catalogo.todos()).toEqual([]);
  });
});
