const COLORES_TIPOS: Record<string, string> = {
  normal: '#A8A77A',
  fire: '#EE8130',
  water: '#6390F0',
  electric: '#E0A800',
  grass: '#4FA83D',
  ice: '#4FB5B0',
  fighting: '#C22E28',
  poison: '#A33EA1',
  ground: '#B8923A',
  flying: '#7E67D6',
  psychic: '#F95587',
  bug: '#8E9E12',
  rock: '#9A8A2C',
  ghost: '#735797',
  dragon: '#6F35FC',
  dark: '#705746',
  steel: '#8A8AA8',
  fairy: '#D685AD',
};
export function colorTipo(clave: string): string {
  return COLORES_TIPOS[clave] ?? '#777777';
}