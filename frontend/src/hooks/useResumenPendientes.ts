import { useAgendaList } from './useAgendaLista';
import { useAppointmentFiltersState } from './useTurnoFiltrosEstado';

/** Aplica fechas y patente directamente sobre la grilla del Resumen.
 * @returns Página de solicitudes sin iniciar y filtros que comparten el contador del tablero.
 */
export function useDashboardPending() {
  const filters = useAppointmentFiltersState('admin', false);
  const list = useAgendaList('admin', { ...filters, queue: 'requested' });
  return { ...list, ...filters };
}
