import { useState } from 'react';
import { useRouter } from 'expo-router';
import { useRemoteData } from '../../hooks/useDatosRemotos';
import type { Page } from '../../types/entidades';
import type { CancellationEvent } from '../../types/cancelacion';
import { Button } from '../../components/atoms/Boton';
import { Text } from '../../components/atoms/Texto';
import { Notice } from '../../components/molecules/Aviso';
import { Pagination } from '../../components/molecules/Paginacion';
import { SectionHeader } from '../../components/molecules/SeccionCabecera';
import { CancellationRecord } from '../../components/molecules/CancelacionRegistro';
import { Screen } from '../../components/organisms/Pantalla';
import { View } from 'react-native';

/** Registro administrativo permanente con paginación; reprogramar no retira sus eventos.
 * @returns Historial del servidor y acceso al mismo turno para revisarlo o reprogramarlo.
 */
export function CancellationHistoryScreen() {
  const [page, setPage] = useState(1);
  const q = useRemoteData<Page<CancellationEvent>>('/appointments/cancellation-history', {
    page,
    limit: 20,
  });
  return (
    <Screen
      refreshing={q.loading}
      onRefresh={q.refresh}
      onRevalidate={q.revalidate}
      refreshInterval={15000}
    >
      <SectionHeader
        title="Cancelaciones de clientes"
        subtitle="Hasta 10 minutos: posible error al reservar. Desde 48 horas: posible imprevisto. Entre ambos: cancelación posterior. Son orientaciones; se conserva el motivo del cliente."
      />
      <Notice error={q.error} onRetry={q.refresh} />
      {!q.loading && q.data?.total === 0 && <Text>No hay cancelaciones registradas.</Text>}
      <CancellationHistoryItems items={q.data?.items ?? []} />
      {q.data && (
        <Pagination page={page} total={q.data.total} limit={q.data.limit} onChange={setPage} />
      )}
    </Screen>
  );
}

/** Cada evento sigue enlazando al turno original aunque ya tenga otra fecha. */
function CancellationHistoryItems({ items }: { items: CancellationEvent[] }) {
  const router = useRouter();
  return (
    <>
      {items.map((event) => (
        <View key={event.id} style={{ gap: 8 }}>
          <CancellationRecord event={event} />
          <Button
            label={`Ver turno #${event.appointmentId}`}
            variant="secondary"
            onPress={() => router.push(`/appointment/${event.appointmentId}`)}
          />
        </View>
      ))}
    </>
  );
}
