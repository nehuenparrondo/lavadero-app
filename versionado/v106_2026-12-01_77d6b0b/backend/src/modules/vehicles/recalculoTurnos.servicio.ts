import { AppError } from '../../errors/AplicacionError.js';
import type { Actor } from '../../types/dominio.js';
import type { Executor } from '../../utils/baseDeDatos.js';
import { quote } from '../appointments/cotizacionReserva.servicio.js';
import {
  contractedServices,
  openVehicleAppointments,
  saveRepricing,
} from './recalculoTurnos.repositorio.js';
/** Recalcula únicamente contratos sin iniciar; cualquier rechazo revierte también la edición del vehículo.
 * @param actor Cliente titular o administrador ya autorizado.
 * @param vehicleId Vehículo editado bajo el bloqueo común de agenda.
 * @param typeId Nueva categoría activa.
 * @param executor Transacción de edición; mantiene la misma conexión y bloqueo de cada turno.
 * @returns Promesa sin valor; deja categoría, precios y auditoría consistentes.
 */
export async function repriceVehicleAppointments(
  actor: Actor,
  vehicleId: string,
  typeId: string,
  executor: Executor,
) {
  const appointments = await openVehicleAppointments(vehicleId, executor);
  for (const appointment of appointments) {
    if (
      !['pending', 'confirmed'].includes(appointment.status) ||
      Number(appointment.paidCents) > 0
    )
      throw new AppError(
        409,
        'VEHICLE_WORK_STARTED',
        'No podés cambiar la categoría mientras haya un lavado en proceso o con cobros registrados.',
      );
    const services = await contractedServices(appointment.id, executor);
    const priced = await quote(
      actor,
      { vehicleTypeId: typeId, serviceIds: services.map((s) => s.serviceId) },
      executor,
    );
    await saveRepricing(
      appointment.id,
      typeId,
      priced.items,
      actor.id,
      appointment.totalCents,
      executor,
    );
  }
}
