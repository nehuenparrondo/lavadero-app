import type { CancellationEvent } from '../../types/cancelacion';
import { cancellationElapsed, cancellationLabel } from '../../utils/cancelacionTiempo';
import { appointmentDate } from '../../utils/formato';
import { Text } from '../atoms/Texto';
import { Card } from './Tarjeta';

/** Muestra hechos y clasificación por separado para evitar atribuir un motivo no declarado.
 * @param props Evento persistido, exclusivo de la respuesta administrativa.
 * @returns Reserva, cancelación, intervalo y motivo legibles incluso después de reprogramar.
 */
export function CancellationRecord({ event: e }: { event: CancellationEvent }) {
  return (
    <Card>
      <Text style={{ fontWeight: '700' }}>
        Turno #{e.appointmentId} · {e.clientName ?? 'Cliente presencial'}
      </Text>
      <Text>{cancellationLabel(e.classification)}</Text>
      <Text>Reservado: {appointmentDate(e.bookedAt)}</Text>
      <Text>Cancelado: {appointmentDate(e.cancelledAt)}</Text>
      <Text>Tiempo hasta cancelar: {cancellationElapsed(e.elapsedSeconds)}</Text>
      <Text>Fecha que tenía el turno: {appointmentDate(e.startsAt)}</Text>
      <Text>Motivo: {e.reason || 'Sin motivo registrado'}</Text>
      <Text>Registrado por: {e.actorName}</Text>
    </Card>
  );
}
