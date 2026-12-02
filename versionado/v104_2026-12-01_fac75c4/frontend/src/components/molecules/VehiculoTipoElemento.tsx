import { View } from 'react-native';
import type { VehicleType } from '../../types/entidades';
import { Button } from '../atoms/Boton';
import { Text } from '../atoms/Texto';
/** Categoría y acciones del catálogo; una baja lógica conserva el nombre visible en el historial.
 * @param props - Propiedades tipadas: type, onEdit, onDeactivate.
 * @returns Vista de VehicleTypeItem con el contrato de propiedades declarado.
 */
export function VehicleTypeItem({
  type,
  onEdit,
  onDeactivate,
}: {
  type: VehicleType;
  onEdit: () => void;
  onDeactivate: () => void;
}) {
  return (
    <View style={{ gap: 8 }}>
      <Text>
        {type.name}
        {type.isActive ? '' : ' · Inactivo'}
      </Text>
      <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
        <Button label="Editar" variant="quiet" onPress={onEdit} />
        {type.isActive && <Button label="Desactivar" variant="quiet" onPress={onDeactivate} />}
      </View>
    </View>
  );
}
