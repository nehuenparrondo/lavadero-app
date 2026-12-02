import type { VehicleType } from '../types/entidades';
/** Mantiene una selección vigente cuando se retira una categoría durante la consulta.
 * @param types Tipos recibidos de la API; administración también recibe los inactivos.
 * @param requestedId Última categoría elegida por el usuario.
 * @returns Oferta activa y categoría efectiva; nunca conserva una selección eliminada.
 */
export function catalogTypeSelection(types: VehicleType[], requestedId: string) {
  const availableTypes = types.filter((type) => type.isActive);
  const selectedType =
    availableTypes.find((type) => type.id === requestedId) ?? availableTypes[0];
  return { availableTypes, selectedType, typeId: selectedType?.id ?? '' };
}
