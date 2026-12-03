import { insertTeamNotice } from './avisosEquipo.repositorio.js';
import { NotFoundError } from '../../errors/NoEncontradoError.js';
import type { Actor } from '../../types/dominio.js';
import type { Executor } from '../../utils/baseDeDatos.js';
import { assertAppointmentAccess } from './turnos.acceso.js';
import { findAppointment } from './turnos.repositorio.js';
import { cancelSchema } from './turnos.esquema.js';
import { recordCancellation } from './turnos.escritura.repositorio.js';
import { markCancellationRead, readCancellationNotices } from './cancelacion.repositorio.js';
import { isoTime, sqlTime, utcMillis } from './horarios.js';
import { insertCancellationEvent } from './cancelacionHistorial.repositorio.js';
import { cancellationClassification } from './cancelacionTiempo.js';

/** Guarda el motivo validado dentro de la misma transacción del cambio de estado.
 * @param id Turno bloqueado por la operación de cancelación.
 * @param actor Autor y rol obtenidos de la sesión autenticada.
 * @param reason Motivo obligatorio; se normalizan espacios antes de guardarlo.
 * @param executor Conexión de la transacción que conserva estado, autor e historial.
 * @returns Resultado de persistir la cancelación; un rechazo revierte la transacción completa.
 */
export async function saveCancellation(
  id: string,
  actor: Actor,
  reason: string,
  executor: Executor,
) {
  const validated = cancelSchema.parse({ reason }).reason;
  const appointment = (await findAppointment(id, executor))!;
  const now = Date.now();
  const elapsed = Math.max(0, now - utcMillis(appointment.createdAt));
  await insertCancellationEvent(
    {
      appointmentId: id,
      actorId: actor.id,
      actorRole: actor.role,
      reason: validated,
      bookedAt: appointment.createdAt,
      cancelledAt: sqlTime(now),
      startsAt: appointment.startsAt,
      elapsedSeconds: Math.floor(elapsed / 1000),
      classification: actor.role === 'client' ? cancellationClassification(elapsed) : 'team',
    },
    executor,
  );
  const result = await recordCancellation(id, actor.id, validated, executor);
  if (actor.role === 'client')
    await insertTeamNotice(id, actor.id, 'cancellation', validated, executor);
  return result;
}

/** Proyecta los avisos del cliente con fechas UTC del contrato REST.
 * @param actor Cliente autenticado por la ruta protegida.
 * @returns Avisos pendientes que sobreviven al cierre de sesión o cambio de dispositivo.
 */
export async function cancellationNotices(actor: Actor) {
  const notices = await readCancellationNotices(actor.id);
  return notices.map((notice) => ({
    ...notice,
    startsAt: isoTime(notice.startsAt),
    cancelledAt: isoTime(notice.cancelledAt),
  }));
}

/** Confirma lectura sin permitir acceder a avisos de otro cliente.
 * @param actor Cliente autenticado que confirma haber leído el aviso.
 * @param id Identificador validado del turno cancelado.
 * @returns Confirmación idempotente; conserva motivo, notas e historial del turno.
 */
export async function acknowledgeCancellation(actor: Actor, id: string) {
  const appointment = await findAppointment(id);
  assertAppointmentAccess(actor, appointment);
  if (
    appointment.status !== 'cancelled' ||
    appointment.cancelledById === actor.id ||
    !appointment.cancelledById
  )
    throw new NotFoundError();
  await markCancellationRead(id, actor.id);
  return { read: true };
}
