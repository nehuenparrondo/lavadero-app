import type { z } from 'zod';
import type { Actor } from '../../types/dominio.js';
import { ForbiddenError } from '../../errors/ProhibidoError.js';
import { AppError } from '../../errors/AplicacionError.js';
import { transaction } from '../../utils/transaccion.js';
import { readHours, readSettings } from '../settings/configuracion.repositorio.js';
import { assertAppointmentAccess, presentAppointment } from './turnos.acceso.js';
import { findAppointment, overlapping, setStatus } from './turnos.repositorio.js';
import type { Appointment } from './turnos.tipos.js';
import type { rescheduleSchema } from './reprogramacion.esquema.js';
import { businessWindow, sqlTime, utcMillis } from './horarios.js';
import { bookingIntervals } from './intervalos.js';
import { availableStarts } from './disponibilidad.servicio.js';
import { assertBookingSlot } from './horarioReserva.servicio.js';
import { assignAvailableEmployee } from './responsabilidad.repositorio.js';
import { saveReschedule } from './reprogramacion.repositorio.js';

/** Exige equipo y turno cancelado; el comando genérico de estado no reactiva cancelados. */
function assertReschedule(actor: Actor, appointment: Appointment | undefined) {
  if (actor.role !== 'admin' && actor.role !== 'employee') throw new ForbiddenError();
  assertAppointmentAccess(actor, appointment);
  if (appointment.status !== 'cancelled')
    throw new AppError(409, 'RESCHEDULE_CLOSED', 'Solo se puede cambiar un turno cancelado.');
}

/** Busca disponibilidad con la duración contratada, aunque el catálogo haya cambiado.
 * @param actor Empleado o administrador autenticado.
 * @param id Turno cancelado que se quiere recuperar.
 * @param date Día ISO local de atención.
 * @returns Horarios libres, duración y moneda para elegir sin crear otra reserva.
 */
export async function rescheduleSlots(actor: Actor, id: string, date: string) {
  const appointment = await findAppointment(id);
  assertReschedule(actor, appointment);
  const settings = await readSettings();
  if (!settings) throw new AppError(503, 'SETTINGS_MISSING', 'Falta configurar el negocio.');
  const a = appointment!;
  const window = businessWindow(date, settings, await readHours());
  const booked = window
    ? await overlapping(sqlTime(window.open), sqlTime(window.close), id)
    : [];
  const durationMinutes = (utcMillis(a.endsAt) - utcMillis(a.startsAt)) / 60_000;
  const slots = availableStarts(
    window,
    durationMinutes,
    settings,
    bookingIntervals(booked),
    a.vehicleId,
  );
  return {
    slots,
    durationMinutes,
  };
}

/** Actualiza y confirma el mismo turno atómicamente bajo el bloqueo común.
 * @param actor Empleado o administrador; el servidor determina autor y permisos.
 * @param id ID del turno conservado.
 * @param input Inicio con zona y versión que vio el formulario.
 * @returns Mismo ID confirmado, con nueva fecha y señal de turno cambiado.
 */
export async function rescheduleAppointment(
  actor: Actor,
  id: string,
  input: z.infer<typeof rescheduleSchema>,
) {
  return transaction(async (connection) => {
    const settings = await readSettings(connection, true);
    if (!settings) throw new AppError(503, 'SETTINGS_MISSING', 'Falta configurar el negocio.');
    const appointment = await findAppointment(id, connection, true);
    assertReschedule(actor, appointment);
    const a = appointment!;
    if (a.version !== input.version)
      throw new AppError(
        409,
        'STALE_APPOINTMENT',
        'El turno cambió. Actualizá antes de continuar.',
      );
    const duration = (utcMillis(a.endsAt) - utcMillis(a.startsAt)) / 60_000;
    const { start, end } = await assertBookingSlot(
      input.startsAt,
      duration,
      a.vehicleId,
      settings,
      connection,
    );
    await saveReschedule(a, sqlTime(start), sqlTime(end), actor.id, connection);
    await assignAvailableEmployee(id, sqlTime(start), sqlTime(end), connection);
    await setStatus(id, 'confirmed', actor.id, connection);
    return presentAppointment((await findAppointment(id, connection))!, actor);
  });
}
