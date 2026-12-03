import { useEffect, useRef } from 'react';
import { useLocalSearchParams } from 'expo-router';
import type { useAppointmentDetail } from './useDetalleTurno';

/** Abre una sola vez el diálogo pedido desde Cancelar turno, luego de conocer los permisos.
 * @param m Detalle autorizado, disponibilidad de cancelación y setter del diálogo.
 * @returns Si el acceso solicitó cancelar, para explicar cualquier restricción de plazo.
 */
export function useRequestedCancellation(m: ReturnType<typeof useAppointmentDetail>) {
  const { cancel } = useLocalSearchParams<{ cancel?: string }>();
  const opened = useRef('');
  const a = m.detail.data;
  useEffect(() => {
    if (cancel === 'true' && a && m.canCancel && opened.current !== a.id) {
      opened.current = a.id;
      m.setCancelOpen(true);
    }
  }, [cancel, a, m.canCancel, m.setCancelOpen]);
  return cancel === 'true';
}
