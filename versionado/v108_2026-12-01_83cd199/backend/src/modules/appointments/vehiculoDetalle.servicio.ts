import { AppError } from '../../errors/AplicacionError.js';
import type { Actor } from '../../types/dominio.js';
import { saveDescription } from './detallesTurno.repositorio.js';
import { transaction } from '../../utils/transaccion.js';
import { assertAppointmentAccess } from './turnos.acceso.js';
import { findAppointment } from './turnos.repositorio.js';

/** El titular agrega observaciones al turno confirmado, sin cambiar lo contratado.
 * @param actor - Titular autenticado; id y description identifican la descripción del turno.
 * @param id - Turno cuya titularidad se comprueba antes de guardar.
 * @param description - Descripción validada del vehículo para esta visita; queda ligada al turno.
 * @returns Confirmación del guardado.
 */
export async function saveVehicleDetail(actor: Actor, id: string, description: string) {
  return transaction(async (connection) => {
    const appointment = await findAppointment(id, connection, true);
    assertAppointmentAccess(actor, appointment);
    if (appointment.status !== 'confirmed')
      throw new AppError(
        409,
        'VEHICLE_DETAIL_CLOSED',
        'Podés editar la descripción antes de que empiece el lavado.',
      );
    await saveDescription(id, description, connection);
    return { updated: true };
  });
}
