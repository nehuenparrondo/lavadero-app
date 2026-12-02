import type { Service, VehicleType } from '../types/entidades';
import { pesosToCents } from './pesosACentavos';
/** Contexto capturado al abrir el precio; el formulario no puede cambiar la categoría. */
export interface ServicePriceSelection {
  service: Service;
  type: VehicleType;
}
/** Precarga el importe de la categoría seleccionada, expresado en pesos.
 * @param selection Servicio y tipo capturados al abrir, o null cuando está cerrado.
 * @returns Valor inicial sin reutilizar importes de otra categoría.
 */
export function servicePriceInitial(selection: ServicePriceSelection | null) {
  const cents = selection?.service.prices.find(
    (p) => p.vehicleTypeId === selection.type.id,
  )?.priceCents;
  return { price: cents === undefined ? '' : String(cents / 100) };
}
/** Construye el destino usando el contexto original, nunca un tipo enviado desde el campo.
 * @param selection Pareja servicio/categoría que se está editando.
 * @param values Único importe editable, en pesos argentinos.
 * @returns Ruta y cuerpo del cambio de tarifa en centavos.
 */
export function servicePriceUpdate(
  selection: ServicePriceSelection,
  values: Record<string, string>,
) {
  return {
    path: `/services/${selection.service.id}/prices/${selection.type.id}`,
    body: { priceCents: pesosToCents(values.price ?? '') },
  };
}
