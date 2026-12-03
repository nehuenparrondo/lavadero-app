import { z } from 'zod';
/** Colores de carrocería admitidos para nuevas altas y cambios explícitos de color. */
export const VEHICLE_COLORS = [
  'Blanco',
  'Negro',
  'Gris',
  'Plata',
  'Rojo',
  'Azul',
  'Verde',
  'Amarillo',
  'Naranja',
  'Marrón',
  'Beige',
  'Dorado',
  'Bordó',
  'Violeta',
  'Rosa',
  'Celeste',
  'Multicolor',
] as const;

const colorAliases: Record<string, string> = {
  roja: 'rojo',
  blanca: 'blanco',
  negra: 'negro',
  amarilla: 'amarillo',
  dorada: 'dorado',
  plateada: 'plata',
  plateado: 'plata',
  gris_plata: 'plata',
  bordo: 'bordo',
  rojo_bordo: 'bordo',
  marron: 'marron',
  morado: 'violeta',
  purpura: 'violeta',
  cafe: 'marron',
};

/** Tolera mayúsculas, tildes y nombres comunes; guarda una etiqueta uniforme.
 * @param input Color ingresado por una aplicación anterior o un formulario actual.
 * @returns Nombre canónico si se reconoce; conserva entradas desconocidas para que Zod las rechace.
 */
export function normalizeVehicleColor(input: string) {
  const key = input
    .trim()
    .toLocaleLowerCase('es')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/gu, '');
  const normalized = colorAliases[key.replace(/\s+/gu, '_')] ?? key;
  return (
    VEHICLE_COLORS.find(
      (color) =>
        color
          .toLocaleLowerCase('es')
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/gu, '') === normalized,
    ) ?? input.trim()
  );
}
/** Valida colores en la API, incluso cuando se omite la interfaz de selección. */
export const vehicleColorSchema = z
  .string()
  .transform(normalizeVehicleColor)
  .pipe(z.enum(VEHICLE_COLORS, { error: 'Elegí un color de vehículo válido.' }));
