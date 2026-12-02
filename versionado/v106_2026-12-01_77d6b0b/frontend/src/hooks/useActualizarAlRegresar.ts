import { useFocusEffect } from 'expo-router';
import { useCallback, useRef } from 'react';
import { isForeground, subscribeForeground } from '../utils/primerPlano';
import { createRefreshGate } from '../utils/actualizacionControl';
import type { RefreshTrigger } from '../utils/actualizacionControl';

/** Actualiza al regresar a la ruta/app y, opcionalmente, mientras se usa una agenda.
 * @param refresh Recarga vigente; las vistas estáticas no instalan listeners.
 * @param busy Evita solapar la carga o mutación de la pantalla.
 * @param interval Milisegundos entre consultas visibles; cero deshabilita el sondeo.
 * @param revalidate Recarga silenciosa opcional que conserva la lista del mismo filtro.
 * @returns void; elimina listeners/timer al salir y nunca consulta con la app oculta.
 */
export function useRefreshOnReturn(
  refresh?: () => void | Promise<void>,
  busy = false,
  interval = 0,
  revalidate?: (trigger: RefreshTrigger) => void | Promise<void>,
) {
  const current = useRef({ refresh, revalidate, busy });
  current.current = { refresh, revalidate, busy };
  const visited = useRef(false);
  const enabled = Boolean(refresh);
  useFocusEffect(
    useCallback(() => {
      if (!enabled) return;
      let active = true;
      const update = createRefreshGate(
        (trigger: RefreshTrigger) =>
          (current.current.revalidate ?? current.current.refresh)?.(trigger),
        () => active && !current.current.busy && isForeground(),
      );
      const run = (trigger: RefreshTrigger) => {
        void update(trigger).catch(() => undefined);
      };
      if (visited.current) run('resume');
      visited.current = true;
      const unsubscribe = subscribeForeground(() => run('resume'));
      const timer = interval > 0 ? setInterval(() => run('interval'), interval) : undefined;
      return () => {
        active = false;
        unsubscribe();
        if (timer) clearInterval(timer);
      };
    }, [enabled, interval]),
  );
}
