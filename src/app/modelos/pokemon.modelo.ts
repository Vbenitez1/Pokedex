import { EtiquetaTipo } from './tipo.modelo';

export interface PokemonResumen {
  id: number;
  nombre: string;
  imagenUrl: string;
}
export interface EstadisticaPokemon {
  nombre: string;
  valor: number;
}
export interface PokemonDetalle extends PokemonResumen {
  alturaMetros: number;
  pesoKilogramos: number;
  tipos: EtiquetaTipo[];
  habilidades: string[];
  estadisticas: EstadisticaPokemon[];
}
export interface PaginaPokemon {
  resultados: PokemonResumen[];
  hayMas: boolean;
}