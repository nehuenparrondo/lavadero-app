import type { useAppointments } from '../../hooks/useTurnos';
import { today } from '../../utils/formato';
import { ChoiceGroup } from '../molecules/OpcionGrupo';

/** Accesos de una pulsación que aplican un conjunto coherente de filtros.
 * @param props Agenda del equipo o del administrador.
 * @returns Hoy, todas las fechas y las dos bandejas de administración.
 */
export function AppointmentAgendaPresets({ m }: { m: ReturnType<typeof useAppointments> }) {
  const value = m.plate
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
  return (
    <ChoiceGroup
      value={value}
      onChange={m.choosePreset}
      options={[
        { value: 'today', label: 'Hoy' },
        { value: 'all', label: 'Todas las fechas' },
        ...(m.mode === 'admin' ? [{ value: 'new', label: 'Nuevas solicitudes' }] : []),
      ]}
    />
  );
}
