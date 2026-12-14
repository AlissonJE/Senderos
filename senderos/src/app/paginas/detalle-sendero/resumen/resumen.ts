import { Component, input } from '@angular/core';
import { Sendero } from '../../../modelos/sendero';

@Component({
  selector: 'app-resumen',
  templateUrl: './resumen.html',
})
export class Resumen {
  readonly sendero = input.required<Sendero>();
}
