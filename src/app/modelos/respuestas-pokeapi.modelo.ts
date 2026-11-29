export interface ReferenciaNombrada {
  name: string;
  url: string;
}
export interface RespuestaListaPokeApi {
  count: number;
  next: string | null;
  previous: string | null;
  results: ReferenciaNombrada[];
}
export interface RespuestaPokemonPokeApi {
  id: number;
  name: string;
  height: number;
  weight: number;
  types: { slot: number; type: ReferenciaNombrada }[];
  abilities: { ability: ReferenciaNombrada; is_hidden: boolean }[];
  stats: { base_stat: number; effort: number; stat: ReferenciaNombrada }[];
}
export interface RespuestaTipoPokeApi {
  id: number;
  name: string;
  damage_relations: {
    double_damage_to: ReferenciaNombrada[];
    double_damage_from: ReferenciaNombrada[];
  };
  pokemon: { slot: number; pokemon: ReferenciaNombrada }[];
}