import type { useAppointmentFlags } from './useTurnoIndicadores';
import type { useAppointmentMutation } from './useTurnoCambio';
/** Traduce acciones del detalle a comandos; la API vuelve a comprobar cada permiso.
 * @param flags Selección de responsable y controles locales de diálogos/formularios, no permisos de seguridad.
 * @param mutate Envía el comando, conserva mensajes y consulta el estado confirmado.
 * @returns Comandos de asignación, cancelación con motivo, inicio, confirmación y nota; cerrar un diálogo requiere éxito.
 */
export function appointmentCommands(
  flags: ReturnType<typeof useAppointmentFlags>,
  mutate: ReturnType<typeof useAppointmentMutation>['mutate'],
) {
  const assign = async () => {
    await mutate(
      'patch',
      '/assignment',
      { employeeId: flags.employeeId },
      'Responsable guardado.',
    );
  };
  const cancel = (v: Record<string, string>) => cancelWithReason(flags, mutate, v);
  const advance = async () => {
    await mutate('patch', '/status', {
      status: 'in_progress',
    });
  };
  const setAdminStatus = async () => {
    await mutate('patch', '/status', { status: 'confirmed' });
  };
  const addNote = async (v: Record<string, string>) => {
    if ((await mutate('post', '/notes', { body: v.body })) !== undefined)
      flags.setNoteRevision((revision) => revision + 1);
  };
  return { assign, cancel, advance, setAdminStatus, addNote };
}

/** Cierra el diálogo únicamente después de guardar y consultar el estado persistido. */
async function cancelWithReason(
  flags: Parameters<typeof appointmentCommands>[0],
  mutate: Parameters<typeof appointmentCommands>[1],
  values: Record<string, string>,
) {
  const result = await mutate(
    'post',
    '/cancel',
    { reason: values.reason ?? '' },
    'Turno cancelado. El motivo quedó registrado.',
  );
  if (result !== undefined) flags.setCancelOpen(false);
}
