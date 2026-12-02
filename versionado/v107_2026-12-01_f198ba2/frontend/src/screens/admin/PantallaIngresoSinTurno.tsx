import { Notice } from '../../components/molecules/Aviso';
import { SectionHeader } from '../../components/molecules/SeccionCabecera';
import { Screen } from '../../components/organisms/Pantalla';
import { WalkInVehicle } from '../../components/organisms/IngresoSinTurnoVehiculo';
import { WalkInServices } from '../../components/organisms/IngresoSinTurnoServicios';
import { WalkInConfirmation } from '../../components/organisms/IngresoSinTurnoConfirmacion';
import { useWalkIn } from '../../hooks/useIngresoSinTurno';

/** Registro rápido para autos presentes, sin alta previa en cuentas ni garaje.
 * @returns Formulario administrativo y confirmación persistida.
 */
export function WalkInScreen() {
  const m = useWalkIn();
  return (
    <Screen onRefresh={m.refresh} onRevalidate={m.revalidate}>
      <SectionHeader
        title="Auto sin turno"
        subtitle="Anotá la llegada en pocos pasos. No hace falta que el vehículo esté en el garaje."
      />
      <Notice error={m.action.error || m.error} />
      {!m.result && (
        <>
          <WalkInVehicle m={m} />
          <WalkInServices m={m} />
        </>
      )}
      <WalkInConfirmation m={m} />
    </Screen>
  );
}
