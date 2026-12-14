import { Component, input } from '@angular/core';

@Component({
  selector: 'app-opiniones',
  templateUrl: './opiniones.html',
})
export default class Opiniones {
  readonly id = input.required<string>();
  protected readonly opiniones = [
    { autor: 'Caminante 1', texto: 'Lleva agua: no hay fuentes en el camino.' },
    { autor: 'Caminante 2', texto: 'Sal temprano para evitar la niebla.' },
  ];
}
