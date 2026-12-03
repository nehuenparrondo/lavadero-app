import type { useDashboard } from '../../hooks/useResumen';
import { AgendaRangeFilters } from './AgendaRangoFiltros';
import { Card } from '../molecules/Tarjeta';
import { AppointmentPagination } from './TurnoPaginacion';
import { Notice } from '../molecules/Aviso';
import { SectionHeader } from '../molecules/SeccionCabecera';
import { PendingAppointments } from './PendientesTurnos';
/** Turnos por atender del negocio; un fallo de consulta no se anuncia como lista vacía.
 * @param props Recurso paginado de pendientes.
 * @returns Encabezado y resultados con enlace a la gestión completa.
 */
export function DashboardPending({
  resource: r,
}: {
  resource: ReturnType<typeof useDashboard>['pending'];
}) {
  return (
    <>
      <SectionHeader
        title="Lavados pendientes"
        subtitle="Buscá por patente y por rango de fechas. Tocá una fila para gestionar el lavado."
      />
      <Card>
        <AgendaRangeFilters m={r} />
      </Card>
      <Notice error={r.error} onRetry={r.refresh} />
      <PendingAppointments
        items={r.data?.items ?? []}
        loading={r.loading || Boolean(r.error)}
      />
      <AppointmentPagination manager={r} />
    </>
  );
}
