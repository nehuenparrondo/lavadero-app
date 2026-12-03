import { useState } from 'react';
import { useRouter } from 'expo-router';
import type { useTeamNotices } from '../../hooks/useAvisosEquipo';
import type { TeamNotice } from '../../types/avisosEquipo';
import { appointmentDate } from '../../utils/formato';
import { Button } from '../atoms/Boton';
import { Text } from '../atoms/Texto';
import { Badge } from '../atoms/Etiqueta';
import { Card } from '../molecules/Tarjeta';
import { Notice } from '../molecules/Aviso';

/** Acceso de mensajes pendientes que permanece visible aunque la cancelación salga de la grilla.
 * @param props Bandeja propia del integrante del equipo y comandos de lectura.
 * @returns Contador con icono de mensaje, motivos completos y confirmación individual.
 */
export function TeamAgendaNotices({ m }: { m: ReturnType<typeof useTeamNotices> }) {
  const [open, setOpen] = useState(false);
  return (
    <Card>
      <Button
        icon="message"
        label={`Mensajes pendientes${m.data ? ` · ${m.data.total}` : ''}`}
        variant="secondary"
        onPress={() => setOpen(!open)}
      />
      <Notice error={m.error || m.action.error} onRetry={m.refresh} />
      {open && m.data?.total === 0 && <Text>No hay avisos pendientes.</Text>}
      {open &&
        m.data?.items.map((item) => (
          <TeamNoticeCard
            key={item.id}
            item={item}
            busy={m.action.busy}
            read={() => m.acknowledge(item.id)}
          />
        ))}
      {open && m.data && m.data.total > m.data.items.length && (
        <Text>Al marcar los avisos como leídos se mostrarán los siguientes.</Text>
      )}
    </Card>
  );
}

/** El motivo nunca se trunca; abrir el turno no confirma lectura por accidente. */
function TeamNoticeCard({
  item,
  busy,
  read,
}: {
  item: TeamNotice;
  busy: boolean;
  read: () => Promise<void>;
}) {
  const router = useRouter();
  return (
    <Card>
      <Badge
        label={
          item.kind === 'cancellation'
            ? 'Turno cancelado por el cliente'
            : 'Mensaje del cliente'
        }
        tone="warning"
      />
      <Text style={{ fontWeight: '700' }}>
        {item.clientName} · {item.plate || 'Vehículo pendiente'}
      </Text>
      <Text>{appointmentDate(item.startsAt)}</Text>
      <Text>
        {item.kind === 'cancellation' ? 'Motivo: ' : ''}
        {item.body}
      </Text>
      <Button
        label="Abrir turno y conversación"
        variant="quiet"
        onPress={() => router.push(`/appointment/${item.appointmentId}`)}
      />
      <Button label="Marcar como leído" variant="secondary" loading={busy} onPress={read} />
    </Card>
  );
}
