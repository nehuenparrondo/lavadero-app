import type { useAppointments } from '../../hooks/useTurnos';
import { CancelAppointmentCard } from '../molecules/CancelarTurnoTarjeta';
import { CollectionState } from './ColeccionEstado';
import { AppointmentPagination } from './TurnoPaginacion';

/** Distingue una consulta fallida de una lista vacía de reservas propias.
 * @param props Modelo paginado del cliente que abre la cancelación.
 * @returns Reservas próximas y controles para consultar todas las páginas.
 */
export function ClientCancellationList({ m }: { m: ReturnType<typeof useAppointments> }) {
  return (
    <>
      <CollectionState
        loading={m.loading}
        error={m.error}
        empty={!m.data?.items.length}
        emptyTitle="No tenés turnos próximos"
        onRetry={m.refresh}
      >
        {m.data?.items.map((a) => (
          <CancelAppointmentCard key={a.id} appointment={a} />
        ))}
      </CollectionState>
      <AppointmentPagination manager={m} />
    </>
  );
}
