import { Pressable } from 'react-native';
import { useVehicleColor } from '../../hooks/useColorVehiculo';
import { useTheme } from '../../hooks/useTema';
import { vehicleColorSwatch } from '../../utils/colorVehiculo';
import { AppIcon } from '../atoms/AplicacionIcono';
import { Text } from '../atoms/Texto';
import { Button } from '../atoms/Boton';
import { ModalPanel } from '../organisms/ModalPanel';
import { ColorPalette } from './ColorPaleta';
import { ColorSwatch } from './ColorMuestra';
/** Campo compacto compartido por garaje, reserva confirmada e ingreso presencial.
 * @param props Nombre del color y callbacks del formulario; admite lectura de valores históricos.
 * @returns Selector de 44 puntos con paleta desplegable y nombres del catálogo autorizado.
 */
export function ColorInput(props: {
  value: string;
  onChange: (value: string) => void;
  onBlur?: (() => void) | undefined;
  optional?: boolean;
}) {
  const m = useVehicleColor(props.onChange, props.onBlur);
  return (
    <>
      <ColorTrigger value={props.value} onPress={m.show} />
      <ModalPanel compact visible={m.open} title="Color del vehículo" onClose={m.close}>
        <ColorPalette value={props.value} onChoose={m.choose} />
        {props.optional && (
          <Button
            label="Sin informar"
            size="compact"
            variant="quiet"
            onPress={() => {
              props.onChange('');
              m.close();
            }}
          />
        )}
      </ModalPanel>
    </>
  );
}
/** La paleta permanece cerrada mientras se completan los demás datos del vehículo. */
function ColorTrigger({ value, onPress }: { value: string; onPress: () => void }) {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Color: ${value || 'Elegir color'}`}
      accessibilityHint="Abre los colores de vehículo disponibles"
      onPress={onPress}
      style={{
        minHeight: 44,
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        paddingHorizontal: 12,
        paddingVertical: 8,
        borderWidth: 1,
        borderRadius: 10,
        borderColor: colors.border,
        backgroundColor: colors.subtle,
      }}
    >
      <ColorSwatch hex={vehicleColorSwatch(value)} />
      <Text style={{ flex: 1, fontSize: 14 }}>{value || 'Elegir color'}</Text>
      <AppIcon name="chevron" size={16} color={colors.muted} />
    </Pressable>
  );
}
