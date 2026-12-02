import type { Appointment, Payment, Settings, User } from '../types/entidades';
import { refreshResources } from '../utils/actualizacionRecursos';
import { useOptions } from './useOpciones';
import { useRemoteData } from './useDatosRemotos';
/** Consultas del detalle; los recursos administrativos no se solicitan para otros roles.
 * @param id - Identificador del recurso dentro del proyecto actual.
 * @param user - Perfil vigente; nunca incluye una contraseña legible.
 * @param receiptOpen - Indica si debe consultarse y mostrarse el comprobante.
 * @returns Consultas separadas de turno, pagos, comprobante, ajustes y empleados, más su recarga coordinada.
 */
export function useAppointmentResources(id: string, user: User | null, receiptOpen: boolean) {
  const detail = useRemoteData<Appointment>(`/appointments/${id}`, {}, Boolean(id));
  const settings = useRemoteData<Settings>('/business');
  const employees = useOptions<User>('/users', { role: 'employee' }, user?.role === 'admin');
  const payments = useRemoteData<Payment[]>(
    `/appointments/${id}/payments`,
    {},
    Boolean(id) && user?.role !== 'employee',
  );
  const receipt = useRemoteData<Appointment & { receiptNumber: string }>(
    `/appointments/${id}/receipt`,
    {},
    receiptOpen && user?.role !== 'employee',
  );
  const refresh = () => refreshResources(detail, payments, receipt, settings, employees);
  return {
    refresh,
    detail,
    settings,
    employees: employees.items.filter((e) => e.isActive),
    optionsError: employees.error,
    payments,
    receipt,
  };
}
