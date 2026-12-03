import { Pressable, StyleSheet } from 'react-native';
import { useTheme } from '../../hooks/useTema';
import type { IconName } from '../../types/icono';
import { buttonColors } from '../../utils/botonColores';
import { ButtonContent } from './BotonContenido';
/** Contrato de una acción. El callback no se ejecuta mientras carga o está deshabilitada. */
export interface ButtonProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
  variant?: 'primary' | 'secondary' | 'danger' | 'quiet';
  icon?: IconName;
  /** Mantiene 44 puntos táctiles en filtros y controles auxiliares. */
  size?: 'regular' | 'compact';
  /** Contexto completo cuando el texto visible se abrevia en un filtro. */
  accessibilityLabel?: string;
}
/** Acción de 48 puntos con texto, ícono opcional y estado ocupado accesible.
 * @param props Etiqueta visible, callback, variante semántica y estado de interacción.
 * @returns Pressable con contraste del tema; sustituye su contenido por un spinner al cargar.
 */
export function Button({
  label,
  onPress,
  disabled = false,
  loading = false,
  variant = 'primary',
  icon,
  size = 'regular',
  accessibilityLabel,
}: ButtonProps) {
  const { colors } = useTheme();
  const { background, foreground } = buttonColors(variant, colors);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
      disabled={disabled || loading}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        size === 'compact' && styles.compact,
        {
          backgroundColor: background,
          opacity: disabled ? 0.45 : pressed ? 0.88 : 1,
          borderColor: variant === 'secondary' ? colors.border : 'transparent',
          transform: [{ scale: pressed ? 0.985 : 1 }],
        },
      ]}
    >
      <ButtonContent label={label} color={foreground} icon={icon} loading={loading} />
    </Pressable>
  );
}
const styles = StyleSheet.create({
  compact: { minHeight: 44, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10 },
  button: {
    minHeight: 50,
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 9,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
