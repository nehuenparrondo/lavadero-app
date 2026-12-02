import { refreshResources, revalidateResources } from '../utils/actualizacionRecursos';
import { useTeamNotices } from './useAvisosEquipo';
import { useAgendaResources } from './useAgendaRecursos';
import { useAppointmentFiltersState } from './useTurnoFiltrosEstado';
import { useAgendaList } from './useAgendaLista';
/** Coordina filtros, página y opciones; el servidor aplica propiedad y asignaciones.
 * @param mode Experiencia que determina los filtros visibles, sin conceder permisos.
 * @param initialHistory Abre trabajos anteriores en lugar de próximos turnos.
 * @returns Lista paginada, filtros y opciones administrativas con recarga conjunta.
 */
export function useAppointments(
  mode: 'client' | 'employee' | 'admin',
  initialHistory = false,
) {
  const filters = useAppointmentFiltersState(mode, initialHistory);
  const list = useAgendaList(mode, filters);
  const notices = useTeamNotices(mode !== 'client');
  const { clients, employees } = useAgendaResources(mode);
  return {
    ...list,
    revalidate: () => revalidateResources(list, clients, employees, notices),
    mode,
    notices,
    ...filters,
    refresh: () => refreshResources(list, clients, employees, notices),
    clients: clients.items,
    employees: employees.items,
    summaryError: clients.error || employees.error,
  };
}
