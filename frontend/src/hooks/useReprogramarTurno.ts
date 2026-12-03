import { useState } from 'react';
import type { Availability } from '../types/entidades';
import { today } from '../utils/formato';
import { useRemoteData } from './useDatosRemotos';
import type { useAppointmentDetail } from './useDetalleTurno';

/** Coordina una selección de horario libre y confirma el mismo registro.
 * @param m Detalle autorizado y comando que actualiza el turno después del éxito.
 * @returns Fecha, horario, consulta y confirmación sin crear reservas nuevas.
 */
export function useRescheduleAppointment(m: ReturnType<typeof useAppointmentDetail>) {
  const [date, setDate] = useState(today());
  const [slot, setSlot] = useState('');
  const a = m.detail.data!;
  const availability = useRemoteData<Pick<Availability, 'slots' | 'durationMinutes'>>(
    `/appointments/${a.id}/reschedule-slots`,
    {
      date,
    },
  );
  const changeDate = (value: string) => {
    setDate(value);
    setSlot('');
  };
  const confirm = async () => {
    if (!slot || !availability.data?.slots.includes(slot) || availability.loading) return;
    const result = await m.mutate(
      'patch',
      '/reschedule',
      { startsAt: slot, version: a.version },
      'Turno cambiado y confirmado.',
    );
    if (result !== undefined) m.setRescheduleOpen(false);
    else await availability.refresh();
  };
  return { date, changeDate, slot, setSlot, availability, confirm };
}
