import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SENDEROS } from '../../datos/senderos';
import { TarjetaSendero } from './tarjeta-sendero';

describe('TarjetaSendero', () => {
  it('emite el id al pulsar Guardar', async () => {
    TestBed.configureTestingModule({ imports: [TarjetaSendero], providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(TarjetaSendero);
    fixture.componentRef.setInput('sendero', SENDEROS[0]);
    const emitidos: string[] = [];
    fixture.componentInstance.favorito.subscribe((id) => emitidos.push(id));
    await fixture.whenStable();
    (fixture.nativeElement as HTMLElement).querySelector('button')!.click();
    expect(emitidos).toEqual(['laguna-condor']);
    expect((fixture.nativeElement as HTMLElement).textContent).toContain('Media');
  });
});
