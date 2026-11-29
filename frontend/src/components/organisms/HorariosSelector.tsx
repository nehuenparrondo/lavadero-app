import { View } from 'react-native';
import type { useBooking } from '../../hooks/useReserva';
import { AvailableSlots } from '../molecules/DisponibleHorarios';
import { LoadingState } from '../molecules/CargaEstado';
import { Notice } from '../molecules/Aviso';
/** Horarios y total provienen del backend; no calcula precios en el cliente.
 * @param props - Propiedades tipadas: booking.
 * @returns Vista de ScheduleSelector con el contrato de propiedades declarado.
 */
export function ScheduleSelector({ booking: b }: { booking: ReturnType<typeof useBooking> }) {
  if (!b.vehicleTypeId || !b.serviceIds) return null;
  return (
    <View style={{ gap: 16 }}>
      {b.availability.loading && !b.availability.data ? (
        <LoadingState label="Buscando horarios…" />
      ) : (
        <>
          <Notice error={b.availability.error} onRetry={b.availability.refresh} />
          {b.availability.data && (
            <>
              {Boolean(b.draftSlot) && !b.availability.data.slots.includes(b.draftSlot) && (
                <Notice error="El horario que elegiste ya no está disponible. Elegí otro." />
              )}
              <AvailableSlots
                quote={b.availability.data}
                value={b.draftSlot}
                onChange={b.setDraftSlot}
              />
            </>
          )}
        </>
      )}
    </View>
  );
}
