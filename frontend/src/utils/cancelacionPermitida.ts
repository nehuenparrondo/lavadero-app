import type { Appointment, AppointmentStatus, Role } from '../types/entidades';

/** Muestra la cancelación por estado, sin depender del reloj ni de una consulta de ajustes.
 * @param appointment Turno propio cargado desde la API.
 * @param role Rol autenticado; la API vuelve a comprobar permisos y propiedad.
 * @returns Cliente antes de iniciar; administración también conserva la cancelación en proceso.
 */
export function canCancelAppointment(
  appointment: Pick<Appointment, 'status'> | null,
  role: Role | undefined,
) {
  if (!appointment) return false;
  if (role === 'admin')
    return ['pending', 'confirmed', 'in_progress'].includes(appointment.status);
  return role === 'client' && ['pending', 'confirmed'].includes(appointment.status);
}

/** Evita anunciar una restricción después de una cancelación confirmada.
 * @param status Estado persistido del turno consultado.
 * @returns Confirmación si ya se canceló, o explicación específica si el trabajo empezó.
 */
export function cancellationUnavailableMessage(status: AppointmentStatus) {
  if (status === 'cancelled')
    return 'Este turno ya está cancelado. El motivo quedó registrado.';
  if (status === 'in_progress')
    return 'El lavado ya comenzó y no se puede cancelar desde la app. Podés escribirle al equipo en los mensajes del turno.';
  return 'El lavado ya fue realizado o está en verificación y no se puede cancelar.';
}
