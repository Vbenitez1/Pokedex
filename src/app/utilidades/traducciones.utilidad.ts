// Diccionario: nombre del tipo en inglés (API) -> nombre en español
const TRADUCCION_TIPOS: Record<string, string> = {
  normal: 'Normal',
  fire: 'Fuego',
  water: 'Agua',
  electric: 'Eléctrico',
  grass: 'Planta',
  ice: 'Hielo',
  fighting: 'Lucha',
  poison: 'Veneno',
  ground: 'Tierra',
  flying: 'Volador',
  psychic: 'Psíquico',
  bug: 'Bicho',
  rock: 'Roca',
  ghost: 'Fantasma',
  dragon: 'Dragón',
  dark: 'Siniestro',
  steel: 'Acero',
  fairy: 'Hada',
};

const TRADUCCION_ESTADISTICAS: Record<string, string> = {
  hp: 'PS',
  attack: 'Ataque',
  defense: 'Defensa',
  'special-attack': 'Ataque especial',
  'special-defense': 'Defensa especial',
  speed: 'Velocidad',
};
export function capitalizar(texto: string): string {
  const limpio = texto.replace(/-/g, ' ');
  return limpio.charAt(0).toUpperCase() + limpio.slice(1);
}
export function traducirTipo(clave: string): string {
  return TRADUCCION_TIPOS[clave] ?? capitalizar(clave);
}
export function traducirEstadistica(clave: string): string {
  return TRADUCCION_ESTADISTICAS[clave] ?? capitalizar(clave);
}
export function extraerIdDesdeUrl(url: string): number {
  const partes = url.split('/').filter(Boolean);
  return Number(partes[partes.length - 1]);
}