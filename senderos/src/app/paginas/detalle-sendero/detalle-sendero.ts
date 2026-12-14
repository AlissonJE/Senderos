import { Component, inject, input } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Sendero } from '../../modelos/sendero';

@Component({
  selector: 'app-detalle-sendero',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './detalle-sendero.html',
  styleUrl: './detalle-sendero.css',
})
export class DetalleSendero {
  // Llega ya resuelto: el resolver garantiza que existe.
  readonly sendero = input.required<Sendero>();
  private readonly router = inject(Router);

  protected volver(): void {
    this.router.navigate(['/senderos'], {
      queryParams: { dificultad: this.sendero().dificultad },
    });
  }
}
