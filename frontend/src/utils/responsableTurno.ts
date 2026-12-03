import type { Appointment } from '../types/entidades';

/** Distingue la asignación colectiva del responsable que ya tomó el lavado.
 * @param appointment Turno proyectado por la API, sin inferir personas desde el cliente.
 * @returns Equipo activo, nombre del responsable o ausencia de asignación.
 */
export function appointmentEmployeeLabel(
  appointment: Pick<Appointment, 'employeeName' | 'sharedWithTeam'>,
) {
  if (appointment.employeeName) return appointment.employeeName;
  return appointment.sharedWithTeam ? 'Equipo activo' : 'Por asignar';
}
