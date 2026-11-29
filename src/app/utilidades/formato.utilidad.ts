export function formatearNumeroPokedex(id: number): string {
  return '#' + id.toString().padStart(3, '0');
}