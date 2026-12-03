import type { z } from 'zod';
import { AppError } from '../../errors/AplicacionError.js';
import { ForbiddenError } from '../../errors/ProhibidoError.js';
import type { Actor } from '../../types/dominio.js';
import { transaction } from '../../utils/transaccion.js';
import { readHours, readSettings } from '../settings/configuracion.repositorio.js';
import { assertAppointmentAccess } from './turnos.acceso.js';
import { findAppointment, setStatus } from './turnos.repositorio.js';
import type { reviewSchema } from './trabajo.esquema.js';
import { assertCompletionTime, isoTime } from './horarios.js';
import { latestWash, recordReview, submitWash } from './lavado.repositorio.js';

/** Flujo de revisión conservado para compatibilidad; el cierre actual del empleado usa finalizacionPagada.servicio.
 * @param actor - Empleado autenticado que debe ser responsable del turno.
 * @param id - Turno en proceso que se bloquea y valida antes de emitir el parte.
 * @param description - Descripción del trabajo físico que se conserva en el parte.
 * @returns Estado que espera revisión.
 */
export function sendWashForReview(actor: Actor, id: string, description: string) {
  return transaction(async (connection) => {
    const settings = await readSettings(connection, true);
    const appointment = await findAppointment(id, connection, true);
    assertAppointmentAccess(actor, appointment);
    if (appointment.employeeId !== actor.id)
      throw new ForbiddenError(
        'Solo el responsable del turno puede enviar el lavado a revisión.',
      );
    if (appointment.status !== 'in_progress')
      throw new AppError(409, 'WASH_STATE', 'El lavado debe estar en proceso.');
    if (!settings) throw new AppError(503, 'SETTINGS_MISSING', 'Falta configurar el negocio.');
    assertCompletionTime(settings, await readHours(connection));
    await submitWash(id, actor.id, description, connection);
    await setStatus(id, 'awaiting_review', actor.id, connection);
    return { status: 'awaiting_review' };
  });
}

/** Valida el parte exacto inspeccionado; una revisión desactualizada no decide un parte nuevo.
 * @param actor - Administrador autenticado que registra la decisión.
 * @param id - Turno en revisión; se bloquea para evitar decisiones concurrentes.
 * @param input - Identificador del parte, decisión y nota validados; rechaza revisiones desactualizadas.
 * @returns Estado resultante de la revisión.
 */
export function reviewWash(actor: Actor, id: string, input: z.infer<typeof reviewSchema>) {
  return transaction(async (connection) => {
    const settings = await readSettings(connection, true);
    const appointment = await findAppointment(id, connection, true);
    assertAppointmentAccess(actor, appointment);
    const submission = await latestWash(id, connection);
    if (
      appointment.status !== 'awaiting_review' ||
      submission?.id !== input.submissionId ||
      submission.decision
    )
      throw new AppError(
        409,
        'REVIEW_STALE',
        'El parte cambió. Actualizá el turno antes de revisarlo.',
      );
    if (input.decision === 'approved') {
      if (!settings)
        throw new AppError(503, 'SETTINGS_MISSING', 'Falta configurar el negocio.');
      assertCompletionTime(settings, await readHours(connection));
    }
    await recordReview(submission.id, actor.id, input.decision, input.note, connection);
    const status = input.decision === 'approved' ? 'completed' : 'in_progress';
    await setStatus(id, status, actor.id, connection);
    return { status };
  });
}

/** El cliente ve el parte aprobado; el equipo también ve envíos y correcciones internas.
 * @param actor - Identidad que limita los campos del parte a mostrar.
 * @param id - Turno previamente autorizado por el servicio que llama a este presentador.
 * @returns Parte proyectado o null cuando aún no es visible.
 */
export async function presentWash(actor: Actor, id: string) {
  const submission = await latestWash(id);
  if (
    !submission ||
    (actor.role === 'client' &&
      submission.decision !== 'approved' &&
      !submission.completedByEmployee)
  )
    return null;
  const publicFields = {
    id: submission.id,
    employeeName: submission.employeeName,
    description: submission.description,
    submittedAt: isoTime(submission.submittedAt),
    decision: submission.decision,
    reviewedAt: submission.reviewedAt ? isoTime(submission.reviewedAt) : null,
    completedByEmployee: Boolean(submission.completedByEmployee),
    rating: submission.rating,
  };
  if (actor.role === 'client') return { ...publicFields, feedbackId: submission.feedbackId };
  return {
    ...publicFields,
    reviewNote: submission.reviewNote,
    reviewerName: submission.reviewerName,
  };
}
