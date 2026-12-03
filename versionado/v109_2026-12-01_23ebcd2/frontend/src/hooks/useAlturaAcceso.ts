import { useWindowDimensions } from 'react-native';
/** Tamaño disponible de la pantalla nativa; KeyboardAvoidingView descuenta el teclado.
 * @returns Ancho y altura para decidir la composición del acceso.
 */
export function useAuthViewport() {
  return { ...useWindowDimensions(), pageTop: 0 };
}
