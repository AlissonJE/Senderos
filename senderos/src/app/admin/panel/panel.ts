import { Component, inject } from '@angular/core';
import { Salidas } from '../../servicios/salidas';
import { Sesion } from '../../servicios/sesion';

@Component({
  selector: 'app-panel',
  templateUrl: './panel.html',
})
export class Panel {
  protected readonly sesion = inject(Sesion);
  protected readonly salidas = inject(Salidas);
}
