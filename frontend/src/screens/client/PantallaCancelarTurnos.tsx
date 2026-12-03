import { useAppointments } from '../../hooks/useTurnos';
import { Screen } from '../../components/organisms/Pantalla';
import { PageHeading } from '../../components/molecules/PaginaEncabezado';
import { ClientCancellationList } from '../../components/organisms/ClienteCancelacionesLista';

/** Ofrece cancelación con motivo, hasta que comienza el lavado, con autorización del backend.
 * @returns Apartado de turnos próximos propios con acceso al diálogo de cancelación.
 */
export function CancelAppointmentsScreen() {
  const m = useAppointments('client');
  return (
    <Screen refreshing={m.loading} onRefresh={m.refresh} onRevalidate={m.revalidate}>
      <PageHeading
        eyebrow="Mis reservas"
        title="Cancelar un turno"
        detail="Elegí tu turno y escribí el motivo. El equipo recibirá un aviso. Podés cancelar hasta que el empleado inicie el lavado. No se exigen dos horas de anticipación."
      />
      <ClientCancellationList m={m} />
    </Screen>
  );
}
