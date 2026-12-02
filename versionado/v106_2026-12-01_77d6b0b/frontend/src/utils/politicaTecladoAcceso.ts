import type { ScrollViewProps } from 'react-native';
/** Política de foco del acceso, compartida con la prueba del ScrollView web real.
 * @param platform Plataforma que renderiza el formulario.
 * @returns Opciones que conservan el teclado durante los desplazamientos automáticos en web.
 */
export function authKeyboardProps(
  platform: string,
): Pick<ScrollViewProps, 'keyboardDismissMode' | 'keyboardShouldPersistTaps'> {
  return {
    keyboardShouldPersistTaps: 'handled',
    keyboardDismissMode: platform === 'web' ? 'none' : 'on-drag',
  };
}
