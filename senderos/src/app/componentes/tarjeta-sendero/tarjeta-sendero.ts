import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Sendero } from '../../modelos/sendero';

@Component({
  selector: 'app-tarjeta-sendero',
  imports: [RouterLink],
  templateUrl: './tarjeta-sendero.html',
  styleUrl: './tarjeta-sendero.css',
})
export class TarjetaSendero {
  readonly sendero = input.required<Sendero>();
  readonly esFavorito = input(false);
  readonly favorito = output<string>();

  protected alternar(): void {
    this.favorito.emit(this.sendero().id);
  }
}
