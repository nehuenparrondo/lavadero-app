import { View } from 'react-native';
import { useProfile } from '../../hooks/usePerfil';
import { Avatar } from '../atoms/Avatar';
import { Text } from '../atoms/Texto';
import { Card } from '../molecules/Tarjeta';
/** Identifica la sesión propia con nombre, email y avatar opcional.
 * @param props - Propiedades tipadas: p.
 * @returns Vista de ProfileIdentity con el contrato de propiedades declarado.
 */
export function ProfileIdentity({ p }: { p: ReturnType<typeof useProfile> }) {
  return (
    <Card>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 16 }}>
        <Avatar name={p.user?.firstName ?? ''} url={p.user?.avatarUrl ?? null} />
        <View style={{ flex: 1, minWidth: 0 }}>
          <Text style={{ fontWeight: '800', fontSize: 20 }}>
            {p.user?.firstName} {p.user?.lastName}
          </Text>
          <Text style={{ fontSize: 13 }} numberOfLines={2}>
            {p.user?.email}
          </Text>
        </View>
      </View>
    </Card>
  );
}
