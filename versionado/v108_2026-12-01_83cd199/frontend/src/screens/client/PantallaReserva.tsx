import { View } from 'react-native';
import { BookingSection } from '../../components/molecules/ReservaSeccion';
import { Notice } from '../../components/molecules/Aviso';
import { OverviewColumns } from '../../components/molecules/PanoramaColumnas';
import { PageHeading } from '../../components/molecules/PaginaEncabezado';
import { BookingClientField } from '../../components/organisms/ReservaClienteCampo';
import { BookingSchedule } from '../../components/organisms/ReservaHorarios';
import { BookingServicesField } from '../../components/organisms/ReservaServiciosCampo';
import { BookingSummary } from '../../components/organisms/ReservaResumen';
import { BookingTypeField } from '../../components/organisms/ReservaTipoCampo';
import { Screen } from '../../components/organisms/Pantalla';
import { useBooking } from '../../hooks/useReserva';
import { useBookingSummaryNavigation } from '../../hooks/useNavegacionResumenReserva';

/** Reserva por pasos, con servicios separados y total siempre verificable.
 * @returns Formulario adaptable que solicita el vehículo particular después de reservar.
 */
export function BookingScreen() {
  const b = useBooking();
  const summary = useBookingSummaryNavigation(b);
  return (
    <Screen
      refreshing={b.optionsLoading}
      onRefresh={b.refresh}
      refreshInterval={10_000}
      onRevalidate={b.revalidateAvailability}
      scrollRequest={summary.scrollRequest}
    >
      <PageHeading
        eyebrow="Nueva visita"
        title="Reservá tu lavado"
        detail="Elegí el servicio y un horario libre. Los datos del vehículo van después."
      />
      <Notice error={b.error || b.loadError} onRetry={b.refresh} />
      {b.admin && <BookingClientField b={b} />}
      <OverviewColumns
        primary={<BookingDetails b={b} onSave={summary.saveSlot} />}
        secondary={<BookingSummary b={b} />}
      />
    </Screen>
  );
}

/** Mantiene juntos los controles de cada paso antes del resumen final. */
function BookingDetails({
  b,
  onSave,
}: {
  b: ReturnType<typeof useBooking>;
  onSave: () => void;
}) {
  return (
    <View style={{ gap: 20 }}>
      <BookingSection number="1" title="Elegí cómo cuidarlo">
        <BookingTypeField b={b} />
        <BookingServicesField b={b} />
      </BookingSection>
      <BookingSchedule b={b} onSave={onSave} />
    </View>
  );
}
