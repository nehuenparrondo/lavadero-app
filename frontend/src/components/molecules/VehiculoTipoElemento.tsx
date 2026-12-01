import { View } from 'react-native';
import type { VehicleType } from '../../types/entidades';
import { Button } from '../atoms/Boton';
import { Text } from '../atoms/Texto';
/** Categoría y acciones del catálogo; una baja lógica conserva el nombre visible en el historial.
 * @param props Categoría y acciones para editar o solicitar su eliminación.
 * @returns Vista de VehicleTypeItem con el contrato de propiedades declarado.
 */
export function VehicleTypeItem({
  type,
  onEdit,
  onDelete,
}: {
  type: VehicleType;
  onEdit: () => void;
  onDelete: () => void;
}) {
  return (
    <View style={{ gap: 8 }}>
      <Text>
        {type.name}
        {type.isActive ? '' : ' · Retirado del catálogo'}
      </Text>
      <View style={{ flexDirection: 'row', gap: 8, flexWrap: 'wrap' }}>
        <Button label="Editar" variant="quiet" onPress={onEdit} />
        {type.isActive && (
          <Button label="Eliminar tipo" icon="trash" variant="danger" onPress={onDelete} />
        )}
      </View>
    </View>
  );
}
