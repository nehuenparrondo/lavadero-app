import type { Appointment, Payment, User } from '../types/entidades';
import { revalidateResources } from '../utils/actualizacionRecursos';
import { useOptions } from './useOpciones';
import { useRemoteData } from './useDatosRemotos';
/** Consultas del detalle; los recursos administrativos no se solicitan para otros roles.
 * @param id - Identificador del recurso dentro del proyecto actual.
 * @param user - Perfil vigente; nunca incluye una contraseña legible.
 * @param receiptOpen - Indica si debe consultarse y mostrarse el comprobante.
 * @returns Detalle, pagos solo si existen, comprobante y empleados; recarga silenciosa sin desmontar formularios.
 */
export function useAppointmentResources(id: string, user: User | null, receiptOpen: boolean) {
  const detail = useRemoteData<Appointment>(`/appointments/${id}`, {}, Boolean(id));
  const employees = useOptions<User>('/users', { role: 'employee' }, user?.role === 'admin');
  const payments = useRemoteData<Payment[]>(
    `/appointments/${id}/payments`,
    {},
    Boolean(id) && user?.role !== 'employee' && Number(detail.data?.paidCents) > 0,
  );
  const receipt = useRemoteData<Appointment & { receiptNumber: string }>(
    `/appointments/${id}/receipt`,
    {},
    receiptOpen && user?.role !== 'employee',
  );
  const refresh = () => revalidateResources(detail, payments, receipt, employees);
  const refreshTurn = () => revalidateResources(detail, payments, receipt);
  return {
    refresh,
    refreshTurn,
    detail,
    employees: employees.items.filter((e) => e.isActive),
    optionsError: employees.error,
    payments,
    receipt,
  };
}
