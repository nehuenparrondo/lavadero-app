import { useState } from 'react';
import { View } from 'react-native';
import type { useTeamNotices } from '../../hooks/useAvisosEquipo';
import { Button } from '../atoms/Boton';
import { Text } from '../atoms/Texto';
import { Notice } from '../molecules/Aviso';
import { LoadingState } from '../molecules/CargaEstado';
import { TeamNoticeRow } from '../molecules/EquipoMensajeFila';
import { ModalPanel } from './ModalPanel';
import { TeamNoticeDetail } from './EquipoMensajeDetalle';

/** Acceso de mensajes pendientes que permanece visible aunque la cancelación salga de la grilla.
 * @param props Bandeja propia del integrante del equipo y comandos de lectura.
 * @returns Acceso compacto a una bandeja con vista previa y lectura explícita por cuenta.
 */
export function TeamAgendaNotices({ m }: { m: ReturnType<typeof useTeamNotices> }) {
  const [open, setOpen] = useState(false);
  return (
    <View style={{ gap: 6 }}>
      <View style={{ alignSelf: 'flex-start' }}>
        <Button
          icon="message"
          size="compact"
          label={`Mensajes pendientes${m.data ? ` · ${m.data.total}` : ''}`}
          variant="secondary"
          onPress={() => setOpen(true)}
        />
      </View>
      {!open && <Notice error={m.error} onRetry={m.refresh} />}
      {open && <TeamInboxDialog m={m} close={() => setOpen(false)} />}
    </View>
  );
}

/** El aviso desaparece solo después de confirmar su lectura en el servidor y recargar la bandeja. */
function TeamInboxDialog({
  m,
  close,
}: {
  m: ReturnType<typeof useTeamNotices>;
  close: () => void;
}) {
  const [selectedId, setSelectedId] = useState('');
  const selected = m.data?.items.find((item) => item.id === selectedId);
  return (
    <ModalPanel compact visible title="Mensajes de clientes" onClose={close}>
      <Notice error={m.error || m.action.error} onRetry={m.refresh} />
      {!m.data && m.loading && <LoadingState />}
      {selected ? (
        <TeamNoticeDetail
          item={selected}
          busy={m.action.busy}
          read={() => m.acknowledge(selected.id)}
          back={() => setSelectedId('')}
          close={close}
        />
      ) : (
        <TeamInboxList m={m} select={setSelectedId} />
      )}
    </ModalPanel>
  );
}

/** Las vistas previas reducen altura; cada motivo conserva su detalle completo. */
function TeamInboxList({
  m,
  select,
}: {
  m: ReturnType<typeof useTeamNotices>;
  select: (id: string) => void;
}) {
  return (
    <>
      <Text style={{ fontSize: 13 }}>
        {m.data?.total ?? 0} pendientes · Abrí un mensaje para leerlo completo.
      </Text>
      {m.data?.total === 0 && <Text>No hay avisos pendientes.</Text>}
      {m.data?.items.map((item) => (
        <TeamNoticeRow key={item.id} item={item} onOpen={() => select(item.id)} />
      ))}
      {m.data && m.data.total > m.data.items.length && (
        <Text style={{ fontSize: 13 }}>
          Al marcar como leídos se mostrarán los siguientes.
        </Text>
      )}
    </>
  );
}
