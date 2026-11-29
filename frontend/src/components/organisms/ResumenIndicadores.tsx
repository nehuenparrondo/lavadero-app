import { View } from 'react-native';
import type { useDashboard } from '../../hooks/useResumen';
import { overviewStyles as s } from '../../theme/panorama.estilos';
import { money } from '../../utils/formato';
import { MetricTile } from '../molecules/IndicadorFicha';
/** Métricas diarias y pendientes desde hoy; un recurso no disponible muestra un guion.
 * @param props Resumen diario y página de pendientes, consultados independientemente.
 * @returns Tres indicadores sin tendencias inventadas ni ceros de reemplazo.
 */
export function DashboardIndicators({
  report,
  pending,
}: {
  report: ReturnType<typeof useDashboard>['report'];
  pending: ReturnType<typeof useDashboard>['pending'];
}) {
  return (
    <View style={s.row}>
      <MetricTile
        label="Lavados finalizados"
        value={report.data ? String(report.data.totalWashes) : '—'}
        detail="En la jornada de hoy"
        icon="check"
      />
      <MetricTile
        label="Ingresos registrados"
        value={report.data ? money(report.data.revenueCents) : '—'}
        detail="Cobros de hoy · pesos argentinos"
        icon="wallet"
      />
      <MetricTile
        label="Lavados pendientes"
        value={pending.data ? String(pending.data.total) : '—'}
        detail="Sin iniciar · hoy y próximos días"
        icon="calendar"
      />
    </View>
  );
}
