import { Pressable, View, StyleSheet } from 'react-native';
import { vehicleColorPalette } from '../../constants/coloresVehiculo';
import { useTheme } from '../../hooks/useTema';
import { vehicleColorSwatch } from '../../utils/colorVehiculo';
import { Text } from '../atoms/Texto';
import { ColorSwatch } from './ColorMuestra';
/** Opciones con nombre y muestra; la elección es accesible sin depender de distinguir colores.
 * @param props Valor actual y confirmación de una opción de la paleta.
 * @returns Grilla de tres columnas con objetivos táctiles uniformes.
 */
export function ColorPalette({
  value,
  onChoose,
}: {
  value: string;
  onChoose: (value: string) => void;
}) {
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
      {vehicleColorPalette.map((color) => (
        <ColorOption
          key={color.name}
          color={color}
          selected={vehicleColorSwatch(value) === color.hex}
          onChoose={onChoose}
        />
      ))}
    </View>
  );
}
/** Opción uniforme; la paleta solo distribuye las opciones y este control muestra su selección. */
function ColorOption({
  color,
  selected,
  onChoose,
}: {
  color: (typeof vehicleColorPalette)[number];
  selected: boolean;
  onChoose: (value: string) => void;
}) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Color ${color.name}`}
      accessibilityState={{ selected }}
      onPress={() => onChoose(color.name)}
      style={[
        styles.option,
        {
          borderWidth: selected ? 2 : 1,
          borderColor: selected ? colors.primary : colors.border,
          backgroundColor: selected ? colors.soft : colors.surface,
        },
      ]}
    >
      <ColorSwatch hex={color.hex} />
      <Text style={{ fontSize: 12, fontWeight: selected ? '800' : '500' }}>{color.name}</Text>
    </Pressable>
  );
}
const styles = StyleSheet.create({
  option: {
    width: '30%',
    flexGrow: 1,
    minHeight: 58,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
    padding: 6,
    borderRadius: 10,
  },
});
