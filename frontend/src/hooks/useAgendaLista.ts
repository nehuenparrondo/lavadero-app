import type { Appointment } from '../types/entidades';
import type { useAppointmentFiltersState } from './useTurnoFiltrosEstado';
import { usePagedList } from './usePaginadaLista';
import { useDebouncedValue } from './useDiferidoValor';
/** Traduce filtros visuales a la consulta; el servidor decide la visibilidad efectiva.
 * @param mode Rol de la vista que selecciona el tipo de historial.
 * @param filters Fecha, estado y opciones administrativas vigentes.
 * @returns Lista paginada que nunca mezcla resultados de fechas diferentes.
 */
export function useAgendaList(
  mode: 'client' | 'employee' | 'admin',
  filters: ReturnType<typeof useAppointmentFiltersState>,
) {
  const { history, date, from, to, status, clientId, employeeId, queue } = filters;
  const plate = useDebouncedValue(filters.plate.replace(/[^a-z0-9]/giu, '').slice(0, 16));
  const team = mode !== 'client';
  return usePagedList<Appointment>('/appointments', {
    history: mode === 'admin' || mode === 'employee' || plate ? undefined : String(history),
    scope: team ? (!history && !queue && !status ? 'pending' : 'all') : undefined,
    date: !team && /^\d{4}-\d{2}-\d{2}$/u.test(date) ? date : undefined,
    from: team && from ? from : undefined,
    to: team && to ? to : undefined,
    plate: team && plate ? plate : undefined,
    status: status || undefined,
    clientId: clientId || undefined,
    employeeId: employeeId || undefined,
    queue: mode === 'admin' && queue ? queue : undefined,
  });
}
