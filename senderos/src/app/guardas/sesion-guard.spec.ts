import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { Component } from '@angular/core';
import { sesionGuard } from './sesion-guard';
import { Sesion } from '../servicios/sesion';

@Component({ template: 'ok' })
class Falsa {}

describe('sesionGuard', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([
          { path: 'admin', component: Falsa, canActivate: [sesionGuard] },
          { path: 'login', component: Falsa },
        ]),
      ],
    });
  });

  it('manda al login si no hay sesión', async () => {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/admin');
    expect(TestBed.inject(Router).url).toBe('/login?volver=%2Fadmin');
  });

  it('deja pasar con sesión activa', async () => {
    TestBed.inject(Sesion).iniciar('Lucía');
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/admin');
    expect(TestBed.inject(Router).url).toBe('/admin');
  });
});
