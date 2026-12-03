import { Pressable, View } from 'react-native';
import { useTheme } from '../../hooks/useTema';
import type { TeamNotice } from '../../types/avisosEquipo';
import { appointmentDate } from '../../utils/formato';
import { Text } from '../atoms/Texto';
import { AppIcon } from '../atoms/AplicacionIcono';

/** Vista previa compacta; el texto completo permanece disponible al abrir el aviso.
 * @param props Aviso no leído de la cuenta actual y apertura del detalle.
 * @returns Fila accesible sin acciones de lectura implícitas.
 */
export function TeamNoticeRow({ item, onOpen }: { item: TeamNotice; onOpen: () => void }) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Leer mensaje de ${item.clientName}, ${item.plate || 'vehículo pendiente'}`}
      onPress={onOpen}
      style={({ pressed }) => ({
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 12,
        padding: 12,
        backgroundColor: pressed ? colors.soft : colors.subtle,
        gap: 5,
      })}
    >
      <NoticeIdentity item={item} />
      <Text numberOfLines={2} style={{ fontSize: 14, lineHeight: 20 }}>
        {item.kind === 'cancellation' ? 'Cancelación: ' : ''}
        {item.body}
      </Text>
    </Pressable>
  );
}

/** Identifica al cliente y al turno sin repetir botones ni tarjetas. */
function NoticeIdentity({ item }: { item: TeamNotice }) {
  const { colors } = useTheme();
  return (
    <>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
        <Text numberOfLines={1} style={{ flex: 1, fontWeight: '700', fontSize: 14 }}>
          {item.clientName}
        </Text>
        <AppIcon name="chevron" size={14} color={colors.muted} />
      </View>
      <Text numberOfLines={1} style={{ color: colors.muted, fontSize: 12 }}>
        {item.plate || 'Vehículo pendiente'} · {appointmentDate(item.startsAt)}
      </Text>
    </>
  );
}
