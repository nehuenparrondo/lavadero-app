import { DateInput } from '../../components/molecules/FechaEntrada';
import { ChoiceGroup } from '../../components/molecules/OpcionGrupo';
import { Notice } from '../../components/molecules/Aviso';
import { SectionHeader } from '../../components/molecules/SeccionCabecera';
import { ReportSummary } from '../../components/organisms/InformeResumen';
import { Screen } from '../../components/organisms/Pantalla';
import { useReports } from '../../hooks/useInformes';
/** Reportes administrativos por día, semana o mes.
 * @returns Vista de ReportsScreen con el contrato de propiedades declarado.
 */
export function ReportsScreen() {
  const r = useReports();
  return (
    <Screen refreshing={r.loading} onRefresh={r.refresh} onRevalidate={r.revalidate}>
      <SectionHeader
        title="Reportes"
        subtitle="Actividad e ingresos del lavadero, con datos de cobros registrados."
      />
      <ChoiceGroup
        value={r.period}
        onChange={r.setPeriod}
        options={[
          { value: 'day', label: 'Día' },
          { value: 'week', label: 'Semana' },
          { value: 'month', label: 'Mes' },
        ]}
      />
      <DateInput label="Fecha de referencia del reporte" value={r.date} onChange={r.setDate} />
      <Notice error={r.error} onRetry={r.refresh} />
      {r.data && <ReportSummary report={r.data} />}
    </Screen>
  );
}
