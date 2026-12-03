import { View } from 'react-native';
import { useTheme } from '../../hooks/useTema';
/** Muestra con borde visible también para blanco y negro; el nombre aporta la información accesible.
 * @param props Color aproximado de la paleta; ausente para nombres libres.
 * @returns Círculo decorativo pequeño que nunca sustituye el texto del color.
 */
export function ColorSwatch({ hex }: { hex?: string | undefined }) {
  const { colors } = useTheme();
  return (
    <View
      style={{
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: colors.muted,
        backgroundColor: hex ?? colors.border,
      }}
    />
  );
}
