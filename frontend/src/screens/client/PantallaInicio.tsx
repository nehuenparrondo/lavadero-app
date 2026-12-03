import { PageHeading } from '../../components/molecules/PaginaEncabezado';
import { OverviewColumns } from '../../components/molecules/PanoramaColumnas';
import { CareGuide } from '../../components/molecules/CuidadoGuia';
import { BookingInvitation } from '../../components/organisms/ReservaInvitacion';
import { ClientQuickActions } from '../../components/organisms/ClienteRapidoAcciones';
import { ClientVisitList } from '../../components/organisms/ClienteVisitaLista';
import { Screen } from '../../components/organisms/Pantalla';
import { useHome } from '../../hooks/useInicio';
import { ClientCancellationNotices } from '../../components/organisms/ClienteCancelacionAvisos';
/** Composición del cliente. useHome conserva la obtención y selección de visitas.
 * @returns Inicio personalizado, reserva principal y seguimiento de visitas reales.
 */
export function HomeScreen() {
  const home = useHome();
  return (
    <Screen
      refreshing={home.list.loading}
      refreshInterval={5000}
      onRefresh={home.refresh}
      onRevalidate={home.revalidate}
    >
      <PageHeading
        eyebrow="Tu espacio"
        title={'Hola, ' + (home.user?.firstName ?? '') + '.'}
        detail="Reservá una visita y seguí el estado de tu lavado desde acá."
      />
      <ClientCancellationNotices notices={home.notices} />
      <BookingInvitation />
      <ClientQuickActions />
      <OverviewColumns primary={<ClientVisitList home={home} />} secondary={<CareGuide />} />
    </Screen>
  );
}
