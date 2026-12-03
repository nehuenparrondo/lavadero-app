import type { useAppointmentDetail } from '../../hooks/useDetalleTurno';
import { Text } from '../atoms/Texto';
import { Card } from '../molecules/Tarjeta';
/** Conserva la lectura de descripciones históricas para el equipo, sin duplicar formularios del cliente.
 * @param props Detalle autorizado del turno.
 * @returns Nota anterior solo si existe y pertenece a una vista del equipo.
 */
export function AppointmentVehicleDetail({
  m,
}: {
  m: ReturnType<typeof useAppointmentDetail>;
}) {
  const a = m.detail.data;
  if (!a?.vehicleDescription || m.user?.role === 'client') return null;
  return (
    <Card>
      <Text style={{ fontWeight: '700' }}>Descripción anterior del vehículo</Text>
      <Text>{a.vehicleDescription}</Text>
    </Card>
  );
}
