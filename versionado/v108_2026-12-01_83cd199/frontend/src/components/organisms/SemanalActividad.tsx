import type { useDashboard } from '../../hooks/useResumen';
import { Notice } from '../molecules/Aviso';
import { Text } from '../atoms/Texto';
import { RevenueByWeek } from './IngresosPorSemana';
import { PopularServices } from './SolicitadosServicios';
/** Muestra semanas del mes y demanda de servicios con actualización automática.
 * @param props Recurso contable del mes actual.
 * @returns Gráficos de barras y estado de consulta.
 */
export function WeeklyActivity({
  resource: r,
}: {
  resource: ReturnType<typeof useDashboard>['week'];
}) {
  return (
    <>
      <Notice error={r.error} onRetry={r.refresh} />
      {r.loading && !r.data && <Text>Consultando actividad…</Text>}
      {r.data && (
        <>
          <RevenueByWeek report={r.data} />
          <PopularServices report={r.data} />
        </>
      )}
    </>
  );
}
