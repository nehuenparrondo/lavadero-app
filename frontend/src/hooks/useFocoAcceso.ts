import { useRef } from 'react';
import type { ComponentRef } from 'react';
import type { ScrollView } from 'react-native';
/** En nativo el contenedor del teclado conserva el manejo de ScrollView.
 * @returns Referencia del formulario; la implementación web agrega seguimiento del foco.
 */
export function useAuthFocus() {
  return useRef<ComponentRef<typeof ScrollView>>(null);
}
