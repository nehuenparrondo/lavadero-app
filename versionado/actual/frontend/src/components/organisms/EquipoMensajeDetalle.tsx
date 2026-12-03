import { View } from 'react-native';
import { useRouter } from 'expo-router';
import type { TeamNotice } from '../../types/avisosEquipo';
import { appointmentDate } from '../../utils/formato';
import { Button } from '../atoms/Boton';
import { Text } from '../atoms/Texto';
import { Badge } from '../atoms/Etiqueta';

/** Muestra el mensaje completo y distingue navegar de confirmar su lectura.
 * @param props Aviso, estado de guardado y acciones explícitas de lectura, regreso y cierre.
 * @returns Detalle compacto con contenido íntegro y confirmación persistida por la API.
 */
export function TeamNoticeDetail({
  item,
  busy,
  read,
  back,
  close,
}: {
  item: TeamNotice;
  busy: boolean;
  read: () => Promise<void>;
  back: () => void;
  close: () => void;
}) {
  return (
    <View style={{ gap: 10 }}>
      <Button size="compact" label="Volver a mensajes" variant="quiet" onPress={back} />
      <Badge
        label={
          item.kind === 'cancellation' ? 'Cancelación del cliente' : 'Mensaje del cliente'
        }
        tone="warning"
      />
      <Text style={{ fontWeight: '700' }}>
        {item.clientName} · {item.plate || 'Vehículo pendiente'}
      </Text>
      <Text style={{ fontSize: 13 }}>{appointmentDate(item.startsAt)}</Text>
      <Text selectable style={{ lineHeight: 22 }}>
        {item.body}
      </Text>
      <NoticeActions item={item} busy={busy} read={read} close={close} />
    </View>
  );
}

/** Navegar no marca leído; solo el botón explícito invoca la confirmación del servidor. */
function NoticeActions({
  item,
  busy,
  read,
  close,
}: {
  item: TeamNotice;
  busy: boolean;
  read: () => Promise<void>;
  close: () => void;
}) {
  const router = useRouter();
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      <Button
        size="compact"
        label="Ver turno"
        variant="secondary"
        onPress={() => {
          close();
          router.push(`/appointment/${item.appointmentId}`);
        }}
      />
      <Button
        size="compact"
        label="Marcar como leído"
        icon="check"
        loading={busy}
        onPress={read}
      />
    </View>
  );
}
