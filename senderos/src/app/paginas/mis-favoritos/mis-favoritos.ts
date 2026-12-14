import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Catalogo } from '../../servicios/catalogo';
import { Favoritos } from '../../servicios/favoritos';

@Component({
  selector: 'app-mis-favoritos',
  imports: [RouterLink],
  templateUrl: './mis-favoritos.html',
})
export class MisFavoritos {
  private readonly catalogo = inject(Catalogo);
  protected readonly favoritos = inject(Favoritos);
  protected readonly guardados = computed(() =>
    this.catalogo.todos().filter((s) => this.favoritos.esFavorito(s.id)),
  );
}
