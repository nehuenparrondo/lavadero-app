import { writeResource } from '../api/services/recursoServicio';
import { settingsFields } from '../constants/camposConfiguracion';
import type { Settings } from '../types/entidades';
import { settingsInitialValues } from '../utils/configuracionFormulario';
import { useAction } from './useAccion';
import { useRemoteData } from './useDatosRemotos';
/** Configuración operativa con horario local y capacidad simultánea.
 * @returns Configuración vigente, formulario y guardado; la pantalla no calcula capacidad ni valida reservas por su cuenta.
 */
export function useSettings() {
  const state = useRemoteData<Settings>('/settings');
  const action = useAction();
  const data = state.data;
  const initialValues = settingsInitialValues(data);
  const save = async (v: Record<string, string>) => {
    await action.run(async () => {
      await writeResource('put', '/settings', {
        timeZone: data?.timeZone ?? 'America/Argentina/Buenos_Aires',
        cancellationNoticeMinutes: Number(v.cancellation),
        simultaneousCapacity: Number(v.capacity),
        slotStepMinutes: Number(v.step),
        hours: (v.days ?? '')
          .split(',')
          .filter(Boolean)
          .map((day) => ({ weekday: Number(day), opensAt: v.opensAt, closesAt: v.closesAt })),
      });
      await state.refresh();
    });
  };
  return { state, action, fields: settingsFields, initialValues, save };
}
