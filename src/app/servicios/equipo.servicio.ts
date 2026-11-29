import { Injectable, computed, signal } from '@angular/core';
import { Preferences } from '@capacitor/preferences';
import { PokemonResumen } from '../modelos/pokemon.modelo';

export const MAXIMO_EQUIPO = 6;

const CLAVE_EQUIPO = 'mi_equipo';

@Injectable({ providedIn: 'root' })
export class EquipoServicio {
  private readonly _equipo = signal<PokemonResumen[]>([]);
  readonly equipo = this._equipo.asReadonly();
  readonly cantidad = computed(() => this._equipo().length);
  readonly estaLleno = computed(() => this.cantidad() >= MAXIMO_EQUIPO);
  private promesaCarga: Promise<void> | null = null;
  cargar(): Promise<void> {
    if (!this.promesaCarga) {
      this.promesaCarga = this.leerAlmacenamiento();
    }
    return this.promesaCarga;
  }
  estaEnEquipo(id: number): boolean {
    return this._equipo().some((p) => p.id === id);
  }
  async agregar(pokemon: PokemonResumen): Promise<'agregado' | 'repetido' | 'lleno'> {
    if (this.estaEnEquipo(pokemon.id)) {
      return 'repetido';
    }
    if (this.estaLleno()) {
      return 'lleno';
    }
    this._equipo.update((actual) => [...actual, pokemon]);
    await this.guardar();
    return 'agregado';
  }
  async quitar(id: number): Promise<void> {
    this._equipo.update((actual) => actual.filter((p) => p.id !== id));
    await this.guardar();
  }
  private async leerAlmacenamiento(): Promise<void> {
    try {
      const { value } = await Preferences.get({ key: CLAVE_EQUIPO });
      if (value) {
        const datos: unknown = JSON.parse(value);
        if (Array.isArray(datos)) {
          this._equipo.set(datos as PokemonResumen[]);
        }
      }
    } catch {
      this._equipo.set([]);
    }
  }
  private async guardar(): Promise<void> {
    try {
      await Preferences.set({ key: CLAVE_EQUIPO, value: JSON.stringify(this._equipo()) });
    } catch {
    }
  }
}