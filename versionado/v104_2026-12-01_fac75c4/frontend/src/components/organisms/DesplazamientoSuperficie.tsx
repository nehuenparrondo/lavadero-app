import type { ComponentProps } from 'react';
import { ScrollView, View } from 'react-native';
import { useScrollControls } from '../../hooks/useDesplazamientoControles';
import { useScrollRequest } from '../../hooks/useDesplazamientoSolicitud';
import type { ScrollRequest } from '../../hooks/useDesplazamientoSolicitud';
import { ControlledScrollView } from '../molecules/ControladoDesplazamientoVista';
import { FloatingControls } from '../molecules/FlotantesControles';
/** Superficie acotada que mantiene los controles fuera del contenido desplazable.
 * @param props Propiedades del contenido desplazable, incluidos recarga y estilos.
 * @returns Una única región de scroll y botones flotantes comunes a todos los roles.
 */
export function ScrollSurface({
  scrollRequest,
  ...props
}: ComponentProps<typeof ScrollView> & { scrollRequest?: ScrollRequest | undefined }) {
  const controls = useScrollControls();
  useScrollRequest(controls.ref, scrollRequest);
  return (
    <View style={{ flex: 1, minHeight: 0 }}>
      <ControlledScrollView {...props} controls={controls} />
      <FloatingControls showTop={controls.showTop} toTop={controls.toTop} />
    </View>
  );
}
