import type { FormFieldDefinition } from '../types/formulario';
/** Catálogo de carrocería; el servidor valida las mismas etiquetas, sin cambiar datos históricos. */
export const vehicleColors = [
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
];
/** Selector reutilizado en garaje, vehículo posterior e ingreso presencial. */
export const vehicleColorField: FormFieldDefinition = {
  name: 'color',
  label: 'Color del vehículo',
  kind: 'color',
  maxLength: 50,
  options: vehicleColors.map((color) => ({ value: color, label: color })),
};
