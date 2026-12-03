import { TeamAgendaNotices } from './AgendaAvisosEquipo';
import { useRouter } from 'expo-router';
import type { useAppointments } from '../../hooks/useTurnos';
import { appointmentListTitle } from '../../utils/turnoListaTitulo';
import { Button } from '../atoms/Boton';
import { SectionHeader } from '../molecules/SeccionCabecera';
import { AppointmentFilters } from './TurnoFiltros';
import { AppointmentList } from './TurnoLista';
import { AppointmentPagination } from './TurnoPaginacion';
/** Contenido de listado separado del ciclo de actualización de la pantalla.
 * @param props Recurso y filtros correspondientes al rol autenticado.
 * @returns Encabezado, filtros y lista paginada con acceso a una nueva reserva.
 */
export function AppointmentResults({
  manager: m,
}: {
  manager: ReturnType<typeof useAppointments>;
}) {
  const router = useRouter();
  return (
    <>
      <SectionHeader
        title={appointmentListTitle(m.mode, m.history)}
        subtitle="El estado de cada lavado, actualizado."
      />
      {m.mode !== 'employee' && (
        <Button label="+ Reservar turno" onPress={() => router.push('/booking')} />
      )}
      {m.mode !== 'client' && <TeamAgendaNotices m={m.notices} />}
      <AppointmentFilters manager={m} />
      <AppointmentList m={m} />
      <AppointmentPagination manager={m} />
    </>
  );
}
