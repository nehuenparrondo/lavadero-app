import { useRouter } from 'expo-router';
import type { Appointment } from '../../types/entidades';
import { appointmentDate } from '../../utils/formato';
import { Text } from '../atoms/Texto';
import { Button } from '../atoms/Boton';
import { Card } from './Tarjeta';

/** Acceso al diálogo con motivo del turno propio; la API verifica plazo y estado.
 * @param props Reserva visible para su titular.
 * @returns Resumen y acción para cancelar o consultar un turno ya iniciado.
 */
export function CancelAppointmentCard({ appointment: a }: { appointment: Appointment }) {
  const router = useRouter();
  const cancellable = ['pending', 'confirmed'].includes(a.status);
  return (
    <Card>
      <Text style={{ fontWeight: '700' }}>{appointmentDate(a.startsAt)}</Text>
      <Text>
        {a.plate || a.vehicleType} · {a.serviceSummary}
      </Text>
      <Button
        label={cancellable ? 'Cancelar y escribir motivo' : 'Ver turno en curso'}
        variant="secondary"
        onPress={() =>
          router.push({ pathname: '/appointment/[id]', params: { id: a.id, cancel: 'true' } })
        }
      />
    </Card>
  );
}
