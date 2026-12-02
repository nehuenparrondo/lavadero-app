import type { FormFieldDefinition } from '../types/formulario';
/** Importe editable; la categoría ya está fijada por el contexto del catálogo.
 * @returns `FormFieldDefinition[]`.
 */
export function priceFields(): FormFieldDefinition[] {
  return [
    { name: 'price', label: 'Precio en pesos argentinos', kind: 'money', placeholder: '9000' },
  ];
}
/** Edición de categorías preservando sus referencias históricas. */
export const vehicleTypeFields: FormFieldDefinition[] = [
  { name: 'name', label: 'Nombre', maxLength: 80 },
  {
    name: 'isActive',
    label: 'Disponibilidad',
    kind: 'choice',
    options: [
      { value: 'true', label: 'Activo' },
      { value: 'false', label: 'Inactivo' },
    ],
  },
];
