import { TestBed } from '@angular/core/testing';
import { Planear } from './planear';
import { Salidas } from '../../../servicios/salidas';

describe('Planear', () => {
  async function crear() {
    TestBed.configureTestingModule({ imports: [Planear] });
    const fixture = TestBed.createComponent(Planear);
    fixture.componentRef.setInput('id', 'canon-viento');
    await fixture.whenStable();
    return fixture;
  }

  it('no agenda si el formulario es inválido y muestra errores', async () => {
    const fixture = await crear();
    const el = fixture.nativeElement as HTMLElement;
    el.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));
    await fixture.whenStable();
    expect(TestBed.inject(Salidas).total()).toBe(0);
    expect(el.textContent).toContain('Escribe quién organiza la salida');
  });

  it('agenda con datos válidos y reinicia el formulario', async () => {
    const fixture = await crear();
    const el = fixture.nativeElement as HTMLElement;
    const [responsable, correo] = Array.from(el.querySelectorAll('input'));
    responsable.value = 'Lucía';
    responsable.dispatchEvent(new Event('input'));
    correo.value = 'lucia@club.test';
    correo.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    expect(fixture.componentInstance.tieneCambios()).toBe(true);
    el.querySelector('form')!.dispatchEvent(new Event('submit', { cancelable: true }));
    await fixture.whenStable();
    expect(TestBed.inject(Salidas).total()).toBe(1);
    expect(fixture.componentInstance.tieneCambios()).toBe(false);
  });
});
