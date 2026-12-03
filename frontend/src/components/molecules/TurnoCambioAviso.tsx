import type { Appointment } from '../../types/entidades';
import { Text } from '../atoms/Texto';

/** Mantiene la señal de reprogramación visible al volver a iniciar sesión.
 * @param props Turno actual; estado y fecha proceden de la base de datos.
 * @returns Leyenda exacta de cambio para turnos recuperados que siguen activos.
 */
export function AppointmentChangeNotice({ appointment: a }: { appointment: Appointment }) {
  if (!a.rescheduledAt || a.status === 'cancelled') return null;
  return <Text style={{ fontWeight: '700' }}>Turno cambiado</Text>;
}
