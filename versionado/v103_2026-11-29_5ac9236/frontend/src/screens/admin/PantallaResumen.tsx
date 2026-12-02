import { Notice } from '../../components/molecules/Aviso';
import { OverviewColumns } from '../../components/molecules/PanoramaColumnas';
import { AdminQuickActions } from '../../components/organisms/AdministracionRapidoAcciones';
import { AdminQueueLinks } from '../../components/organisms/AdministracionColaEnlaces';
import { AdminComplaintShortcut } from '../../components/organisms/AdministracionReclamoAccesoRapido';
import { DashboardHeading } from '../../components/organisms/ResumenEncabezado';
import { DashboardIndicators } from '../../components/organisms/ResumenIndicadores';
import { DashboardPending } from '../../components/organisms/ResumenPendientes';
import { Screen } from '../../components/organisms/Pantalla';
import { WeeklyActivity } from '../../components/organisms/SemanalActividad';
import { useDashboard } from '../../hooks/useResumen';
/** Compone métricas y bandejas; consultas y cálculos contables permanecen fuera del JSX.
 * @returns Resumen diario, pendientes desde hoy y barras semanales del mes; se revalida mientras está visible.
 */
export function DashboardScreen() {
  const d = useDashboard();
  return (
    <Screen
      refreshing={d.report.loading || d.pending.loading || d.week.loading}
      onRefresh={d.refresh}
      refreshInterval={15_000}
      onRevalidate={d.revalidate}
    >
      <DashboardHeading />
      <DashboardIndicators report={d.report} pending={d.pending} />
      <AdminQueueLinks pending={d.pending.data?.total} />
      <AdminComplaintShortcut resource={d.complaints} />
      <Notice error={d.report.error || d.pending.error} onRetry={d.refresh} />
      <OverviewColumns
        primary={<DashboardPending resource={d.pending} />}
        secondary={<WeeklyActivity resource={d.week} />}
      />
      <AdminQuickActions />
    </Screen>
  );
}
