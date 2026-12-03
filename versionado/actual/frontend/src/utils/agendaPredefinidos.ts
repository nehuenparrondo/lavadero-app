import { today } from './formato';

/** Genera filtros consistentes al abrir una agenda.
 * @param mode Rol de la pantalla.
 * @param history Si se muestran trabajos anteriores.
 * @returns Filtros iniciales; no modifican los permisos del servidor.
 */
export function initialAgendaFilters(mode: string, history: boolean) {
  return {
    history,
    date: mode === 'client' || history ? '' : today(),
    from: mode !== 'client' && !history ? today() : '',
    to: '',
    status: '',
    clientId: '',
    employeeId: '',
    plate: '',
    queue: '',
  };
}

/** Cada bandeja descarta filtros incompatibles de una consulta anterior.
 * @param preset Identificador del acceso rápido.
 * @returns Fecha, estado y cola combinables con el historial del rol.
 */
export function agendaPreset(preset: string) {
  return {
    date: '',
    from: preset === 'today' ? today() : '',
    to: preset === 'today' ? today() : '',
    status: preset === 'review' ? 'awaiting_review' : '',
    queue: preset === 'new' ? 'requested' : '',
    clientId: '',
    employeeId: '',
    plate: '',
  };
}

/** Limpia solo los filtros de gestión sin cambiar el rango elegido.
 * @param current Filtros actuales de la agenda.
 * @returns Copia sin estado, titular ni responsable elegidos.
 */
export function clearAgendaAdvanced(current: ReturnType<typeof initialAgendaFilters>) {
  return { ...current, status: '', clientId: '', employeeId: '' };
}
