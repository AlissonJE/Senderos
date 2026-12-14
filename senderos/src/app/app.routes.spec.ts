import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ApplicationRef } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { Router, provideRouter, withComponentInputBinding, withRouterConfig } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';
import { SENDEROS } from './datos/senderos';

describe('Rutas de Senderos', () => {
  let backend: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter(
          routes,
          withComponentInputBinding(),
          withRouterConfig({ paramsInheritanceStrategy: 'always' }),
        ),
        provideHttpClient(),
        provideHttpClientTesting(),
      ],
    });
    backend = TestBed.inject(HttpTestingController);
  });

  async function ir(url: string) {
    const harness = await RouterTestingHarness.create();
    let lista = false;
    const navegacion = harness.navigateByUrl(url).finally(() => (lista = true));
    while (!lista) {
      await new Promise((r) => setTimeout(r));
      backend.match('/datos/senderos.json').forEach((req) => req.flush(SENDEROS));
    }
    await navegacion;
    TestBed.tick();
    backend.match('/datos/senderos.json').forEach((req) => req.flush(SENDEROS));
    await TestBed.inject(ApplicationRef).whenStable();
    return harness;
  }

  it('redirige a no-encontrada si el sendero no existe', async () => {
    const harness = await ir('/senderos/volcan-perdido');
    expect(TestBed.inject(Router).url).toBe('/no-encontrada');
    expect(harness.routeNativeElement?.textContent).toContain('no existe');
  });

  it('pone el título de cada ruta', async () => {
    await ir('/favoritos');
    expect(TestBed.inject(Title).getTitle()).toBe('Mis favoritos');
  });

  it('/inicio redirige a /', async () => {
    await ir('/inicio');
    expect(TestBed.inject(Router).url).toBe('/');
  });

  it('el detalle abre la pestaña Resumen por defecto', async () => {
    const harness = await ir('/senderos/canon-viento');
    expect(TestBed.inject(Router).url).toBe('/senderos/canon-viento/resumen');
    expect(harness.routeNativeElement?.textContent).toContain('Cañón del Viento');
  });

  it('la pestaña diferida Opiniones recibe el id del padre', async () => {
    const harness = await ir('/senderos/canon-viento/opiniones');
    expect(harness.routeNativeElement?.textContent).toContain('canon-viento');
  });

  it('una ruta desconocida muestra la 404', async () => {
    const harness = await ir('/no-existe-esta-ruta');
    expect(harness.routeNativeElement?.textContent).toContain('no existe');
  });

  it('/admin sin sesión redirige al login con ?volver', async () => {
    await ir('/admin');
    expect(TestBed.inject(Router).url).toBe('/login?volver=%2Fadmin');
  });
});
