import { useVehicleTypes } from '../../hooks/useVehiculoTipos';
import { useState } from 'react';
import { useRefreshOnReturn } from '../../hooks/useActualizarAlRegresar';
import { revalidateResources } from '../../utils/actualizacionRecursos';
import { Button } from '../atoms/Boton';
import { Text } from '../atoms/Texto';
import { Card } from '../molecules/Tarjeta';
import { Notice } from '../molecules/Aviso';
import { VehicleTypeItem } from '../molecules/VehiculoTipoElemento';
import { VehicleTypeDialog } from './VehiculoTipoDialogo';
import { VehicleTypeDeleteDialog } from './VehiculoTipoEliminarDialogo';
/** Categorías registradas y formularios administrativos sin exponer SQL ni identificadores técnicos.
 * @param props Recarga opcional de vehículos cuando se modifica el catálogo.
 * @returns Vista de VehicleTypeManager con el contrato de propiedades declarado.
 */
export function VehicleTypeManager({ onChanged }: { onChanged?: () => Promise<void> }) {
  const m = useVehicleTypes(onChanged);
  useRefreshOnReturn(m.state.refresh, m.action.busy, 15_000, () =>
    revalidateResources(m.state, m.catalog),
  );
  return (
    <>
      <Card>
        <Text style={{ fontSize: 20, fontWeight: '800' }}>Tipos de vehículo y tarifas</Text>
        <Text>Los precios por servicio se aplican a todos los vehículos de ese tipo.</Text>
        <Button label="+ Agregar tipo y tarifas" variant="secondary" onPress={m.create} />
        <Notice error={m.state.error || m.action.error} message={m.action.message} />
        <VehicleTypesList m={m} />
      </Card>
      <VehicleTypeDialog m={m} />
      <VehicleTypeDeleteDialog manager={m} />
    </>
  );
}
/** Los tipos retirados quedan accesibles para recuperar su disponibilidad sin duplicarlos. */
function VehicleTypesList({ m }: { m: ReturnType<typeof useVehicleTypes> }) {
  const [showInactive, setShowInactive] = useState(false);
  return (
    <>
      {m.state.data
        ?.filter((t) => t.isActive || showInactive)
        .map((type) => (
          <VehicleTypeItem
            key={type.id}
            type={type}
            onEdit={() => m.edit(type)}
            onDelete={() => m.requestDelete(type)}
          />
        ))}
      {m.state.data?.some((t) => !t.isActive) && (
        <Button
          variant="quiet"
          label={showInactive ? 'Ocultar tipos retirados' : 'Ver tipos retirados'}
          onPress={() => setShowInactive(!showInactive)}
        />
      )}
    </>
  );
}
