import type { useAppointments } from '../../hooks/useTurnos';
import { SearchSelect } from '../molecules/BuscarSeleccionar';
/** Selector administrativo de empleado para restringir la consulta de turnos.
 * @param props - Propiedades tipadas: m.
 * @returns Vista de AppointmentEmployeeFilter con el contrato de propiedades declarado.
 */
export function AppointmentEmployeeFilter({ m }: { m: ReturnType<typeof useAppointments> }) {
  return (
    <SearchSelect
      compact
      label="Empleado"
      options={[
        { value: '', label: 'Todos' },
        ...m.employees.map((u) => ({
          value: u.id,
          label: `${u.firstName} ${u.lastName}`,
        })),
      ]}
      value={m.employeeId}
      onChange={m.setEmployeeId}
    />
  );
}
