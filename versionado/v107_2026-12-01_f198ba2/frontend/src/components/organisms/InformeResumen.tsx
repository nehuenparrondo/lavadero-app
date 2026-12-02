import { View } from 'react-native';
import { overviewStyles as s } from '../../theme/panorama.estilos';
import type { Report } from '../../types/entidades';
import { money } from '../../utils/formato';
import { MetricTile } from '../molecules/IndicadorFicha';
import { PopularServices } from './SolicitadosServicios';
import { RevenueByWeek } from './IngresosPorSemana';
/** Compone indicadores, ingresos semanales y servicios desde un único reporte.
 * @param props Reporte autorizado del período solicitado.
 * @returns Resumen contable y operativo, sin recalcular ni inferir cifras en la UI.
 */
export function ReportSummary({ report }: { report: Report }) {
  return (
    <>
      <View style={s.row}>
        <MetricTile
          label="Lavados finalizados"
          value={String(report.totalWashes)}
          detail="En el período seleccionado"
          icon="check"
        />
        <MetricTile
          label="Ingresos registrados"
          value={money(report.revenueCents)}
          detail="Cobros del período · ARS"
          icon="wallet"
        />
      </View>
      <RevenueByWeek report={report} />
      <PopularServices report={report} />
    </>
  );
}
