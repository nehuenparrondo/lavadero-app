import type { useAppointments } from '../../hooks/useTurnos';
import { today } from '../../utils/formato';
import { ChoiceButton } from '../molecules/OpcionBoton';
import { FilterGrid } from '../molecules/FiltroGrilla';

/** Accesos de una pulsación que aplican un conjunto coherente de filtros.
 * @param props Agenda del equipo o del administrador.
 * @returns Hoy, todas las fechas y las dos bandejas de administración.
 */
export function AppointmentAgendaPresets({ m }: { m: ReturnType<typeof useAppointments> }) {
  const value = selectedPreset(m);
  const options = [
    { value: 'today', label: 'Hoy' },
    { value: 'all', label: 'Todas las fechas' },
    ...(m.mode === 'admin' ? [{ value: 'new', label: 'Solicitudes' }] : []),
  ];
  return (
    <FilterGrid>
      {options.map((option) => (
        <ChoiceButton
          key={option.value}
          compact
          option={option}
          selected={value === option.value}
          onPress={() => m.choosePreset(option.value)}
        />
      ))}
    </FilterGrid>
  );
}

/** Conserva la precedencia de búsqueda, bandeja y fecha al marcar el acceso activo. */
function selectedPreset(m: ReturnType<typeof useAppointments>) {
  return m.plate
    ? ''
    : m.queue
      ? 'new'
      : m.status === 'awaiting_review'
        ? 'review'
        : m.from === today() && m.to === today()
          ? 'today'
          : !m.from && !m.to
            ? 'all'
            : '';
}
