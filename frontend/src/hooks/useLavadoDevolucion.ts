import { writeResource } from '../api/services/recursoServicio';
import { useAction } from './useAccion';

/** Envía una devolución ligada al turno; el servidor recupera el parte y su autor.
 * @param appointmentId - Turno finalizado sobre el que se envía la devolución.
 * @param refresh - Vuelve a consultar el detalle tras confirmar el envío.
 * @returns Estado del envío y función para enviar entre una y cinco estrellas.
 */
export function useWashFeedback(appointmentId: string, refresh: () => Promise<void>) {
  const action = useAction();
  const send = async (rating: number) => {
    const result = await action.run(
      () =>
        writeResource('post', '/customer-messages', {
          kind: 'feedback',
          appointmentId,
          rating,
        }),
      'Gracias por valorar tu lavado.',
    );
    if (result) await refresh();
  };
  return { ...action, send };
}
