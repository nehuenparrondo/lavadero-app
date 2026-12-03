import type { z } from 'zod';
import { transaction } from '../../utils/transaccion.js';
import { insertTeamNotice } from './avisosEquipo.repositorio.js';
import { AppError } from '../../errors/AplicacionError.js';
import type { Actor } from '../../types/dominio.js';
import { readSettings } from '../settings/configuracion.repositorio.js';
import { assertAppointmentAccess, presentAppointment } from './turnos.acceso.js';
import { appointmentFilter } from './turnos.filtros.repositorio.js';
import * as repo from './turnos.repositorio.js';
import type { appointmentQuerySchema } from './turnos.esquema.js';
import * as notesRepo from './observaciones.repositorio.js';
import { presentWash } from './lavado.servicio.js';
import { isoTime } from './horarios.js';
import { appointmentCancellationEvents } from './cancelacionHistorial.repositorio.js';
import { presentCancellationEvent } from './cancelacionHistorial.servicio.js';

/** Lista turnos propios para clientes y agenda compartida para el equipo y admite filtros administrativos sin ampliar acceso.
 * @param actor - Actor autenticado por el middleware; determina rol y propiedad.
 * @param input - Entrada validada por el esquema del caso de uso.
 * @returns Promesa de un objeto con items, total, page, limit.
 */
export async function listAppointments(
  actor: Actor,
  input: z.infer<typeof appointmentQuerySchema>,
) {
  if (input.queue && actor.role !== 'admin')
    throw new AppError(403, 'FORBIDDEN', 'Esta bandeja es de administración.');
  const settings = await readSettings();
  const { where, values } = appointmentFilter(actor, input, settings?.timeZone ?? 'UTC');
  const result = await repo.listAppointments(
    where,
    values,
    input.page,
    input.limit,
    input.queue
      ? 'NEWEST'
      : input.scope === 'today' ||
          input.scope === 'pending' ||
          input.history === 'false' ||
          input.date ||
          input.from ||
          input.to
        ? 'ASC'
        : 'DESC',
  );
  return { ...result, items: result.items.map((v) => presentAppointment(v, actor)) };
}
/** Detalle autorizado con servicios/observaciones; empleado recibe solo datos operativos.
 * @param actor - Actor autenticado por el middleware; determina rol y propiedad.
 * @param id - Identificador del recurso dentro del proyecto actual.
 * @returns Promesa de un objeto con services, notes, totalCents, paidCents, currencyCode, id, status, startsAt, endsAt, plate.
 */
export async function getAppointment(actor: Actor, id: string) {
  const appointment = await repo.findAppointment(id);
  assertAppointmentAccess(actor, appointment);
  const [items, notes, wash] = await Promise.all([
    repo.readItems(id),
    notesRepo.readNotes(id),
    presentWash(actor, id),
  ]);
  return {
    ...presentAppointment(appointment, actor),
    ...(actor.role === 'admin'
      ? {
          cancellationHistory: (await appointmentCancellationEvents(id)).map(
            presentCancellationEvent,
          ),
        }
      : {}),
    vehicleDescription: appointment.vehicleDescription,
    wash,
    services:
      actor.role === 'employee'
        ? items.map((i) => ({
            serviceId: i.serviceId,
            name: i.name,
            durationMinutes: i.durationMinutes,
          }))
        : items,
    notes: notes.map((note) => ({ ...note, createdAt: isoTime(String(note.createdAt)) })),
  };
}
/** Registra un mensaje del titular o del equipo, con autor autenticado.
 * @param actor - Actor autenticado por el middleware; determina rol y propiedad.
 * @param id - Identificador del recurso dentro del proyecto actual.
 * @param body - Carga validada de la operación de escritura.
 * @returns `Promise<{ created: boolean; }>`.
 */
export async function addNote(actor: Actor, id: string, body: string) {
  return transaction(async (connection) => {
    const appointment = await repo.findAppointment(id, connection, true);
    assertAppointmentAccess(actor, appointment);
    await notesRepo.insertNote(id, actor.id, body, connection);
    if (actor.role === 'client')
      await insertTeamNotice(id, actor.id, 'note', body, connection);
    return { created: true };
  });
}
/** Comprobante de trabajo finalizado, visible al dueño y admin. No equivale a una factura fiscal.
 * @param actor - Actor autenticado por el middleware; determina rol y propiedad.
 * @param id - Identificador del recurso dentro del proyecto actual.
 * @returns Promesa de un objeto con receiptNumber, issuedAt, fiscalInvoice, services, notes, totalCents, paidCents, currencyCode, id, status.
 * @throws Error - Cuando no se cumple una precondición indicada en esta operación.
 */
export async function receipt(actor: Actor, id: string) {
  const appointment = await repo.findAppointment(id);
  assertAppointmentAccess(actor, appointment);
  if (appointment.status !== 'completed')
    throw new AppError(
      409,
      'NOT_COMPLETED',
      'El comprobante está disponible al finalizar el trabajo.',
    );
  return {
    ...(await getAppointment(actor, id)),
    receiptNumber: `LAV-${id}`,
    issuedAt: new Date().toISOString(),
    fiscalInvoice: false,
  };
}
