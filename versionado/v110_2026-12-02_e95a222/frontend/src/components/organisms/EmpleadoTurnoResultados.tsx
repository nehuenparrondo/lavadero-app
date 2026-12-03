import type { useAppointments } from '../../hooks/useTurnos';
import { Notice } from '../molecules/Aviso';
import { SectionHeader } from '../molecules/SeccionCabecera';
import { AppointmentFilters } from './TurnoFiltros';
import { AppointmentList } from './TurnoLista';
import { AppointmentPagination } from './TurnoPaginacion';
/** Filtros y resultados compartidos por agenda e historial del equipo.
 * @param props Recurso operativo compartido por el equipo; un fallo del resumen no oculta sus turnos.
 * @returns Lista paginada con filtros y estados de red visibles.
 */
export function EmployeeAppointmentResults({
  manager: m,
}: {
  manager: ReturnType<typeof useAppointments>;
}) {
  return (
    <>
      <SectionHeader
        title={m.history ? 'Todos los turnos' : 'Hoy'}
        subtitle={
          m.history
            ? 'Elegí una fecha o buscá un vehículo por patente.'
            : 'Al finalizar un lavado, sale de esta lista y queda en Mi historial.'
        }
      />
      {m.history && <AppointmentFilters manager={m} />}
      <Notice error={m.summaryError} onRetry={m.refresh} />
      <AppointmentList m={m} />
      <AppointmentPagination manager={m} />
    </>
  );
}
