import type { useAppointments } from '../../hooks/useTurnos';
import { SearchSelect } from '../molecules/BuscarSeleccionar';
import { statusLabels } from '../molecules/EstadoEtiqueta';
/** Filtra la consulta por estado sin cambiar ningún turno.
 * @param props - Propiedades tipadas: m.
 * @returns Vista de AppointmentStatusFilter con el contrato de propiedades declarado.
 */
export function AppointmentStatusFilter({ m }: { m: ReturnType<typeof useAppointments> }) {
  return (
    <SearchSelect
      compact
      label="Estado"
      value={m.status}
      onChange={m.setStatus}
      options={[
        { value: '', label: 'Todos' },
        ...Object.entries(statusLabels).map(([value, label]) => ({ value, label })),
      ]}
    />
  );
}
