import { Service, computed, signal } from '@angular/core';
import { Salida } from '../modelos/salida';

@Service()
export class Salidas {
  private readonly agendadas = signal<Salida[]>([]);
  readonly lista = this.agendadas.asReadonly();
  readonly total = computed(() => this.agendadas().length);

  agendar(salida: Salida): void {
    this.agendadas.update((lista) => [...lista, salida]);
  }
}
