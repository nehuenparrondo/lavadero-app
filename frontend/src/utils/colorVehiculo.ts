import { vehicleColorPalette } from '../constants/coloresVehiculo';
/** Reconoce nombres habituales y variantes anteriores, sin reemplazar el texto guardado.
 * @param value Color descriptivo, también personalizado o histórico.
 * @returns Muestra aproximada para acompañar el nombre, o undefined para un color libre.
 */
export function vehicleColorSwatch(value: string) {
  const normalized = value
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/gu, '')
    .toLowerCase();
  const aliases: Record<string, string> = {
    blanca: 'blanco',
    negra: 'negro',
    roja: 'rojo',
    plateada: 'plata',
    plateado: 'plata',
    amarilla: 'amarillo',
    morado: 'violeta',
  };
  const name = aliases[normalized] ?? normalized;
  return vehicleColorPalette.find(
    (color) =>
      color.name
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/gu, '')
        .toLowerCase() === name,
  )?.hex;
}
