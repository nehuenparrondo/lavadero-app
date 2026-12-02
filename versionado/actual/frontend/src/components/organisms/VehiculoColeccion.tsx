import { View } from 'react-native';
import { useVehicles } from '../../hooks/useVehiculos';
import { Button } from '../atoms/Boton';
import { Text } from '../atoms/Texto';
import { Card } from '../molecules/Tarjeta';
import { CollectionState } from './ColeccionEstado';
import { ResponsiveGrid } from '../molecules/AdaptableGrilla';
/** Cuadrícula de vehículos autorizados con edición y baja confirmada.
 * @param props - Propiedades tipadas: m.
 * @returns Vista de VehicleCollection con el contrato de propiedades declarado.
 */
export function VehicleCollection({ m }: { m: ReturnType<typeof useVehicles> }) {
  return (
    <CollectionState
      loading={m.loading}
      error={m.fetchError}
      empty={!m.data?.items.length}
      emptyTitle="Todavía no hay vehículos registrados"
      onRetry={m.refresh}
    >
      <ResponsiveGrid>
        {m.data?.items.map((v) => (
          <Card key={v.id}>
            <Text style={{ fontSize: 22, fontWeight: '800' }}>{v.plate}</Text>
            <Text>
              {v.brand} {v.model} · {v.color} · {v.typeName}
            </Text>
            <View style={{ flexDirection: 'row', gap: 10, flexWrap: 'wrap' }}>
              <Button label="Editar" variant="secondary" onPress={() => m.edit(v)} />
              <Button label="Eliminar" variant="quiet" onPress={() => m.requestDelete(v)} />
            </View>
          </Card>
        ))}
      </ResponsiveGrid>
    </CollectionState>
  );
}
