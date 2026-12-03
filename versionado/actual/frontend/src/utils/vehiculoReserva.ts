import type { Vehicle } from '../types/entidades';
/** Obtiene únicamente vehículos del tipo contratado; una categoría ausente nunca habilita todos.
 * @param vehicles Vehículos propios devueltos por la API autenticada.
 * @param typeId Categoría guardada en la reserva confirmada.
 * @returns Vehículos compatibles, preservando el orden recibido y sin modificar el garaje.
 */
export function compatibleReservationVehicles(vehicles: Vehicle[], typeId?: string) {
  return typeId ? vehicles.filter((vehicle) => vehicle.vehicleTypeId === typeId) : [];
}
/** Revalida la elección al enviar para no confiar únicamente en las opciones visibles.
 * @param vehicles Listado propio más reciente.
 * @param typeId Categoría de la reserva, fija para el alta de un vehículo nuevo.
 * @param body Elección de un vehículo existente o datos de identidad sin categoría editable.
 * @returns Sin valor cuando se puede enviar; la API vuelve a comprobar propiedad y categoría.
 * @throws Error Si falta categoría o se intenta usar un vehículo que no corresponde.
 */
export function assertReservationVehicle(
  vehicles: Vehicle[],
  typeId: string | undefined,
  body: { vehicleId: string } | { vehicle: Record<string, string> },
) {
  if (!typeId)
    throw new Error('No pudimos leer la categoría reservada. Volvé a abrir el turno.');
  if (
    'vehicleId' in body &&
    !compatibleReservationVehicles(vehicles, typeId).some((v) => v.id === body.vehicleId)
  )
    throw new Error('Elegí un vehículo del mismo tipo que reservaste.');
  if ('vehicle' in body && body.vehicle.vehicleTypeId && body.vehicle.vehicleTypeId !== typeId)
    throw new Error('El vehículo nuevo debe conservar el tipo elegido al reservar.');
}
