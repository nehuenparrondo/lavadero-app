import type { Appointment } from '../types/entidades';
/** Identifica el auto de trabajo sin obligar a reconocerlo solo por patente.
 * @param a Proyección autorizada del turno.
 * @returns Marca/modelo y color con etiquetas y faltantes explícitos.
 */
export function vehicleDescription(a: Appointment) {
  const name = [a.brand, a.model].filter(Boolean).join(' ') || a.vehicleType || 'Sin informar';
  return `Vehículo: ${name} · Color: ${a.color || 'Sin informar'}`;
}
