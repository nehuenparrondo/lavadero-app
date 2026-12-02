import type { Appointment } from '../types/entidades';
import { appointmentDate } from './formato';

/** Prepara las celdas sin perder las reservas que todavía no tienen patente.
 * @param a Turno proyectado por la API según el rol del usuario.
 * @returns Fecha, cliente, identidad del vehículo y servicios contratados.
 */
export function appointmentGridCells(a: Appointment) {
  const vehicle = [a.plate || 'Patente pendiente', a.brand, a.model, a.vehicleType]
    .filter(Boolean)
    .join(' · ');
  return [
    appointmentDate(a.startsAt),
    a.clientName,
    vehicle,
    a.serviceSummary || 'Sin detalle',
  ];
}
