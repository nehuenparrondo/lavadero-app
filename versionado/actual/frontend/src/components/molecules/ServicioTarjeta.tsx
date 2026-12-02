import { View } from 'react-native';
import type { Service } from '../../types/entidades';
import { money } from '../../utils/formato';
import { Badge } from '../atoms/Etiqueta';
import { Button } from '../atoms/Boton';
import { Text } from '../atoms/Texto';
import { Card } from './Tarjeta';
/** Servicio con descripción, duración y tarifa del tipo seleccionado.
 * @param props - Propiedades tipadas: service, typeId, onEdit, onPrice, onDelete.
 * @returns Vista de ServiceCard con el contrato de propiedades declarado.
 */
export function ServiceCard({
  service,
  typeId,
  onEdit,
  onPrice,
  onDelete,
}: {
  service: Service;
  typeId: string;
  onEdit?: () => void;
  onPrice?: () => void;
  onDelete?: () => void;
}) {
  const price = service.prices.find((p) => p.vehicleTypeId === typeId)?.priceCents;
  return (
    <Card>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          gap: 8,
          flexWrap: 'wrap',
        }}
      >
        <Text style={{ fontSize: 22, fontWeight: '800' }}>{service.name}</Text>
        <Badge label={`${service.durationMinutes} min`} />
      </View>
      <Text>{service.description}</Text>
      <Text style={{ fontSize: 23, fontWeight: '800' }}>
        {price ? money(price) : 'Seleccioná un tipo para consultar el precio'}
      </Text>
      {!service.isActive && <Badge label="Inactivo" tone="warning" />}
      {onEdit && (
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          <Button label="Editar servicio" variant="secondary" onPress={onEdit} />
          {onPrice && <Button label="Editar precios" variant="secondary" onPress={onPrice} />}
          {onDelete && <Button label="Eliminar servicio" variant="quiet" onPress={onDelete} />}
        </View>
      )}
    </Card>
  );
}
