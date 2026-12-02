import { useEffect, useRef } from 'react';
import type { ComponentRef } from 'react';
import type { ScrollView } from 'react-native';
import { observeAuthFocus } from '../utils/focoAcceso.web';
/** Reubica el campo enfocado después de que el teclado modifica la ventana y el scroll.
 * @returns Referencia del único ScrollView de ingreso/registro, con limpieza al desmontar.
 */
export function useAuthFocus() {
  const ref = useRef<ComponentRef<typeof ScrollView>>(null);
  useEffect(() => {
    const node: unknown = ref.current?.getScrollableNode();
    if (node instanceof HTMLElement) return observeAuthFocus(node, window);
  }, []);
  return ref;
}
