import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';
import { entorno } from '../../environments/environment';
import { ReferenciaNombrada, RespuestaListaPokeApi, RespuestaPokemonPokeApi, RespuestaTipoPokeApi, } from '../modelos/respuestas-pokeapi.modelo';
import { PaginaPokemon, PokemonDetalle, PokemonResumen, } from '../modelos/pokemon.modelo';
import { EtiquetaTipo, TipoDetalle, TipoPokemon } from '../modelos/tipo.modelo';
import { capitalizar, extraerIdDesdeUrl, traducirEstadistica, traducirTipo, } from '../utilidades/traducciones.utilidad';

const ID_MAXIMO_PERMITIDO = 10000;
const ID_MAXIMO_TIPO = 18;

@Injectable({ providedIn: 'root' })
export class PokeApiServicio {
  private readonly urlBase = entorno.urlBasePokeApi;
  private readonly urlImagenes =
    'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork';
  constructor(private http: HttpClient) {}
  async obtenerPaginaPokemon(limite = 20, desplazamiento = 0): Promise<PaginaPokemon> {
    const url = `${this.urlBase}/pokemon?limit=${limite}&offset=${desplazamiento}`;
    const respuesta = await firstValueFrom(this.http.get<RespuestaListaPokeApi>(url));
    const todos = respuesta.results.map((r) => this.convertirAResumen(r));
    const resultados = todos.filter((p) => p.id < ID_MAXIMO_PERMITIDO);
    const hayMas = respuesta.next !== null && resultados.length === todos.length;
    return { resultados, hayMas };
  }
  async obtenerDetallePokemon(idONombre: number | string): Promise<PokemonDetalle> {
    const url = `${this.urlBase}/pokemon/${idONombre}`;
    const datos = await firstValueFrom(this.http.get<RespuestaPokemonPokeApi>(url));
    return {
      id: datos.id,
      nombre: capitalizar(datos.name),
      imagenUrl: this.construirUrlImagen(datos.id),
      alturaMetros: datos.height / 10,
      pesoKilogramos: datos.weight / 10,
      tipos: datos.types.map((t) => this.convertirAEtiquetaTipo(t.type.name)),
      habilidades: datos.abilities.map((h) => capitalizar(h.ability.name)),
      estadisticas: datos.stats.map((e) => ({
        nombre: traducirEstadistica(e.stat.name),
        valor: e.base_stat,
      })),
    };
  }
  async obtenerTipos(): Promise<TipoPokemon[]> {
    const url = `${this.urlBase}/type`;
    const respuesta = await firstValueFrom(this.http.get<RespuestaListaPokeApi>(url));
    return respuesta.results
      .map((r) => ({ id: extraerIdDesdeUrl(r.url), ...this.convertirAEtiquetaTipo(r.name) }))
      .filter((tipo) => tipo.id <= ID_MAXIMO_TIPO);
  }
  async obtenerDetalleTipo(clave: string): Promise<TipoDetalle> {
    const url = `${this.urlBase}/type/${clave}`;
    const datos = await firstValueFrom(this.http.get<RespuestaTipoPokeApi>(url));
    return {
      id: datos.id,
      ...this.convertirAEtiquetaTipo(datos.name),
      fuerteContra: datos.damage_relations.double_damage_to.map((t) =>
        this.convertirAEtiquetaTipo(t.name),
      ),
      debilContra: datos.damage_relations.double_damage_from.map((t) =>
        this.convertirAEtiquetaTipo(t.name),
      ),
      pokemon: datos.pokemon
        .map((p) => this.convertirAResumen(p.pokemon))
        .filter((p) => p.id < ID_MAXIMO_PERMITIDO),
    };
  }
  private convertirAResumen(referencia: ReferenciaNombrada): PokemonResumen {
    const id = extraerIdDesdeUrl(referencia.url);
    return {
      id,
      nombre: capitalizar(referencia.name),
      imagenUrl: this.construirUrlImagen(id),
    };
  }
  private convertirAEtiquetaTipo(clave: string): EtiquetaTipo {
    return { clave, nombre: traducirTipo(clave) };
  }
  private construirUrlImagen(id: number): string {
    return `${this.urlImagenes}/${id}.png`;
  }
}