import { VehicleAttachmentForms } from './TurnoVehiculoFormulario';
import type { Appointment } from '../../types/entidades';
import { useAppointmentVehicle } from '../../hooks/useVehiculoTurno';
import { Card } from '../molecules/Tarjeta';
import { Notice } from '../molecules/Aviso';
import { Text } from '../atoms/Texto';

/** El cliente completa el vehículo de su turno confirmado, con la categoría que eligió al reservar.
 * @param props Turno propio y recarga del detalle después de vincular el vehículo.
 * @returns Formulario exclusivo del cliente y opción de usar un vehículo propio existente.
 */
export function AppointmentVehicleAttachment({
  appointment,
  refresh,
}: {
  appointment: Appointment;
  refresh: () => Promise<void>;
}) {
  const m = useAppointmentVehicle(appointment, refresh);
  if (!appointment.vehicleTypeId)
    return <Notice error="No pudimos leer el tipo de vehículo reservado." onRetry={refresh} />;
  return (
    <Card>
      <Text style={{ fontWeight: '800', fontSize: 19 }}>
        Completá los datos de tu vehículo
      </Text>
      <Text>
        El horario está confirmado. Vinculá los datos del{' '}
        {appointment.vehicleType?.toLowerCase() ?? 'vehículo'} para completar la reserva.
      </Text>
      <Text>Tipo de vehículo: {appointment.vehicleType}. Elegido por vos al reservar.</Text>
      <Notice error={m.action.error || m.options.error} message={m.action.message} />
      {(!m.options.loading || m.options.data !== null) && (
        <VehicleAttachmentForms
          key={`${appointment.id}:${appointment.vehicleTypeId}`}
          m={m}
          typeName={appointment.vehicleType ?? 'vehículo reservado'}
        />
      )}
      {m.options.loading && m.options.data === null && (
        <Text>Cargando vehículos compatibles…</Text>
      )}
    </Card>
  );
}
