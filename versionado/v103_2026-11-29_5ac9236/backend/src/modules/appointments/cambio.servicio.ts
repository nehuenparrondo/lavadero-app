import { AppError } from '../../errors/AplicacionError.js';
import { ForbiddenError } from '../../errors/ProhibidoError.js';
import type { Actor } from '../../types/dominio.js';
import type { Executor } from '../../utils/baseDeDatos.js';
import { transaction } from '../../utils/transaccion.js';
import { readSettings } from '../settings/configuracion.repositorio.js';
import { findUser } from '../users/usuarios.repositorio.js';
import { assertAppointmentAccess, canReassign } from './turnos.acceso.js';
import * as repo from './turnos.repositorio.js';
import type { Appointment, AppointmentStatus } from './turnos.tipos.js';
import { bookingIntervals } from './intervalos.js';
import { assignAvailableEmployee } from './responsabilidad.repositorio.js';
import { canFit, utcMillis } from './horarios.js';
import { assertTransition } from './transiciones.js';
import { assertTeamCapacity } from './equipoCapacidad.js';
import { saveCancellation } from './cancelacion.servicio.js';

/** Valida identidad activa; comprueba ocupación solo cuando cambia el responsable. */
async function assertEmployee(
  appointment: Appointment,
  employeeId: string,
  capacity: number,
  executor: Executor,
) {
  const user = await findUser(employeeId, executor);
  if (!user || user.role !== 'employee' || !user.isActive || user.deletedAt)
    throw new AppError(400, 'INVALID_EMPLOYEE', 'Seleccioná un empleado activo.');
  // Guardar al responsable vigente es idempotente: no agrega otra ocupación.
  if (appointment.employeeId === employeeId) return;
  const existing = await repo.overlapping(
    appointment.startsAt,
    appointment.endsAt,
    appointment.id,
    executor,
  );
  const intervals = bookingIntervals(existing);
  if (
    !canFit(
      utcMillis(appointment.startsAt),
      utcMillis(appointment.endsAt),
      capacity,
      intervals,
      employeeId,
      appointment.vehicleId,
    )
  )
    throw new AppError(
      409,
      'EMPLOYEE_BUSY',
      'El empleado o la capacidad no están disponibles.',
    );
}
/** Cambia estado con permisos, horario de finalización, plazo de cancelación y bloqueo de agenda.
 * @param actor - Actor autenticado por el middleware; determina rol y propiedad.
 * @param id - Identificador del recurso dentro del proyecto actual.
 * @param status - Estado solicitado; el servicio comprueba si la transición está permitida.
 * @param reason - Motivo de cancelación conservado en el historial.
 * @returns `Promise<{ updated: boolean; status: "pending" | "confirmed" | "in_progress" | "completed" | "cancelled"; }>`.
 * @throws Error - Cuando no se cumple una precondición indicada en esta operación.
 */
export async function changeStatus(
  actor: Actor,
  id: string,
  status: AppointmentStatus,
  reason = '',
) {
  return transaction(async (connection) => {
    const settings = await readSettings(connection, true);
    if (!settings) throw new AppError(503, 'SETTINGS_MISSING', 'Falta configurar el negocio.');
    const appointment = await repo.findAppointment(id, connection, true);
    assertAppointmentAccess(actor, appointment);
    assertTransition(appointment.status, status, actor.role);
    if (status === 'cancelled')
      assertCancellationNotice(actor, appointment, settings.cancellationNoticeMinutes);
    if (status === 'confirmed' || status === 'in_progress') {
      await assertTeamCapacity(appointment, settings.simultaneousCapacity, connection);
      if (status === 'in_progress') await claimAppointment(actor, appointment, connection);
      else if (!appointment.employeeId)
        await assignAvailableEmployee(
          id,
          appointment.startsAt,
          appointment.endsAt,
          connection,
        );
    }
    await repo.setStatus(id, status, actor.id, connection);
    if (status === 'cancelled') await saveCancellation(id, actor.id, reason, connection);
    return { updated: true, status };
  });
}

/** Permite tomar turnos anteriores o sin responsable sin desplazar una asignación vigente. */
async function claimAppointment(actor: Actor, appointment: Appointment, executor: Executor) {
  if (!appointment.vehicleId && !appointment.isWalkIn)
    throw new AppError(
      409,
      'VEHICLE_REQUIRED',
      'Agregá el vehículo al turno antes de empezar el lavado.',
    );
  if (appointment.employeeId && appointment.employeeId !== actor.id)
    throw new ForbiddenError('Este turno ya tiene un empleado responsable.');
  if (!appointment.employeeId) {
    const scheduled = await repo.overlapping(
      appointment.startsAt,
      appointment.endsAt,
      appointment.id,
      executor,
    );
    if (scheduled.some((v) => v.employeeId === actor.id))
      throw new AppError(409, 'EMPLOYEE_BUSY', 'Ya tenés otro turno en ese horario.');
    await repo.setEmployee(appointment.id, actor.id, executor);
  }
}
/** Guarda un responsable activo sin confirmar ni cambiar el estado del turno.
 * @param actor Administrador autenticado y autorizado por la ruta; no se acepta un actor elegido por el body.
 * @param id Turno que todavía admite reasignación; se bloquea después de la configuración común.
 * @param employeeId Empleado activo; cambiarlo exige capacidad y ausencia de superposiciones.
 * @returns assigned true; guardar al responsable vigente no incrementa la versión ni agrega ocupación.
 * @throws AppError INVALID_EMPLOYEE, ASSIGNMENT_CLOSED o EMPLOYEE_BUSY si no se cumple la regla correspondiente.
 */
export async function assignEmployee(actor: Actor, id: string, employeeId: string) {
  return transaction(async (connection) => {
    const settings = await readSettings(connection, true);
    const appointment = await repo.findAppointment(id, connection, true);
    assertAppointmentAccess(actor, appointment);
    if (!settings) throw new AppError(503, 'SETTINGS_MISSING', 'Falta configurar el negocio.');
    if (!canReassign(appointment))
      throw new AppError(409, 'ASSIGNMENT_CLOSED', 'El turno ya no admite reasignaciones.');
    await assertEmployee(appointment, employeeId, settings.simultaneousCapacity, connection);
    if (appointment.employeeId !== employeeId)
      await repo.setEmployee(id, employeeId, connection);
    return { assigned: true };
  });
}

/** Admin conserva cancelación de emergencia; el cliente respeta la anticipación configurada. */
function assertCancellationNotice(actor: Actor, appointment: Appointment, notice: number) {
  if (
    actor.role === 'client' &&
    utcMillis(appointment.startsAt) - Date.now() <= notice * 60000
  )
    throw new AppError(
      409,
      'CANCELLATION_WINDOW',
      'Ya pasó el plazo para cancelar desde la app.',
    );
}
