import { Pressable, View } from 'react-native';
import { useTheme } from '../../hooks/useTema';
import { ratingStyles as s } from '../../theme/valoracion.estilos';
import { Text } from '../atoms/Texto';

/** Valores del selector y bloqueo durante la escritura. Sin callback solo muestra estrellas. */
interface RatingProps {
  value: number;
  onChange?: ((value: number) => void) | undefined;
  disabled?: boolean;
}

/** Selector de cinco estrellas con etiquetas y selección accesibles.
 * @param props Valor actual, cambio opcional y bloqueo durante el envío.
 * @returns Cinco objetivos táctiles o visualización de la valoración guardada.
 */
export function StarRating({ value, onChange, disabled = false }: RatingProps) {
  return (
    <View style={s.group}>
      <View style={s.row}>
        {[1, 2, 3, 4, 5].map((star) => (
          <StarOption
            key={star}
            star={star}
            value={value}
            onChange={onChange}
            disabled={disabled}
          />
        ))}
      </View>
      <Text>{value ? `${value} de 5 estrellas` : 'Elegí de 1 a 5 estrellas'}</Text>
    </View>
  );
}

/** Una opción comunica su valor al lector de pantalla sin depender del símbolo visual. */
function StarOption({ star, value, onChange, disabled }: RatingProps & { star: number }) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityLabel={`${star} ${star === 1 ? 'estrella' : 'estrellas'}`}
      accessibilityState={{ checked: value === star, disabled: disabled || !onChange }}
      disabled={disabled || !onChange}
      onPress={() => onChange?.(star)}
      style={[s.option, { backgroundColor: value >= star ? colors.soft : 'transparent' }]}
    >
      <Text style={[s.glyph, { color: value >= star ? colors.primary : colors.muted }]}>
        {value >= star ? '★' : '☆'}
      </Text>
    </Pressable>
  );
}
