import { Text } from '../../components/atoms/Texto';
import { Card } from '../../components/molecules/Tarjeta';
import { Notice } from '../../components/molecules/Aviso';
import { SectionHeader } from '../../components/molecules/SeccionCabecera';
import { EntityForm } from '../../components/organisms/EntidadFormulario';
import { Screen } from '../../components/organisms/Pantalla';
import { VehicleTypeManager } from '../../components/organisms/VehiculoTipoGestor';
import { useSettings } from '../../hooks/useConfiguracion';
/** Horarios, capacidad y categorías del negocio.
 * @returns Vista de SettingsScreen con el contrato de propiedades declarado.
 */
export function SettingsScreen() {
  const m = useSettings();
  return (
    <Screen
      refreshing={m.state.loading}
      onRefresh={m.state.refresh}
      onRevalidate={m.state.revalidate}
    >
      <SectionHeader title="Configuración" subtitle="Ajustá la atención del lavadero." />
      <Notice error={m.state.error || m.action.error} message={m.action.message} />
      {m.state.data && (
        <Card>
          <Text>Moneda: pesos argentinos (ARS) · Horario de Argentina</Text>
          <Text>
            El cliente puede cancelar hasta que empiece el lavado. Los cambios de atención se
            aplican a nuevas reservas; los turnos guardados conservan su fecha y precios.
          </Text>
          <EntityForm
            key={m.state.data.hours.map((h) => h.weekday).join(',')}
            fields={m.fields}
            initialValues={m.initialValues}
            onSubmit={m.save}
            busy={m.action.busy}
          />
        </Card>
      )}
      <VehicleTypeManager />
    </Screen>
  );
}
