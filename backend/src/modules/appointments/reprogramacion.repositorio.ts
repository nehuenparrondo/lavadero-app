import type { Executor } from '../../utils/baseDeDatos.js';
import { execute } from '../../utils/baseDeDatos.js';
import type { Appointment } from './turnos.tipos.js';

/** Cambia fecha sobre el mismo ID y conserva el evento anterior en otra tabla.
 * @param appointment Turno cancelado y bloqueado con sus fechas originales.
 * @param startsAt Nuevo inicio SQL validado.
 * @param endsAt Nuevo fin SQL con la duración histórica.
 * @param actorId Autor autenticado del cambio.
 * @param executor Transacción que serializa la agenda.
 * @returns Promesa vacía; no crea turnos ni modifica servicios, precios o pagos.
 */
export async function saveReschedule(
  appointment: Appointment,
  startsAt: string,
  endsAt: string,
  actorId: string,
  executor: Executor,
) {
  await execute(
    `INSERT INTO reprogramaciones_turno
    (appointment_id,changed_by_id,previous_starts_at,previous_ends_at,starts_at,ends_at)
    VALUES(?,?,?,?,?,?)`,
    [appointment.id, actorId, appointment.startsAt, appointment.endsAt, startsAt, endsAt],
    executor,
  );
  await execute(
    `UPDATE turnos SET starts_at=?,ends_at=?,employee_id=NULL,
    cancelled_by_id=NULL,cancellation_reason=NULL,cancellation_read_at=NULL,
    home_hidden_at=NULL WHERE id=?`,
    [startsAt, endsAt, appointment.id],
    executor,
  );
}
