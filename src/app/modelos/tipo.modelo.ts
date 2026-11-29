import { PokemonResumen } from './pokemon.modelo';

export interface EtiquetaTipo {
  clave: string;
  nombre: string;
}
export interface TipoPokemon extends EtiquetaTipo {
  id: number;
}
export interface TipoDetalle extends TipoPokemon {
  fuerteContra: EtiquetaTipo[];
  debilContra: EtiquetaTipo[];
  pokemon: PokemonResumen[];
}