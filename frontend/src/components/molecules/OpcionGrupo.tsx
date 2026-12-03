import { useState } from 'react';
import { View } from 'react-native';
import type { Choice } from '../../types/formulario';
import { toggleChoice } from '../../utils/alternarOpcion';
import { ChoiceButton } from './OpcionBoton';
export type { Choice } from '../../types/formulario';
/** Selector simple o múltiple; delega apariencia y transformación en piezas independientes.
 * @param props - Propiedades tipadas: options, value, onChange, multiple.
 * @returns Vista de ChoiceGroup con el contrato de propiedades declarado.
 */
export function ChoiceGroup({
  options,
  value,
  onChange,
  multiple = false,
  compact = false,
}: {
  options: Choice[];
  value: string;
  onChange: (value: string) => void;
  multiple?: boolean;
  compact?: boolean;
}) {
  const [width, setWidth] = useState(0);
  const columns = Math.min(options.length || 1, width >= 600 ? (compact ? 4 : 3) : 2);
  const itemWidth = width ? (width - (columns - 1) * 8) / columns : '100%';
  return (
    <View
      onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
      style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, alignItems: 'stretch' }}
    >
      {options.map((option) => (
        <View key={option.value} style={{ width: itemWidth }}>
          <ChoiceButton
            option={option}
            compact={compact}
            selected={
              multiple ? value.split(',').includes(option.value) : value === option.value
            }
            onPress={() => onChange(toggleChoice(value, option.value, multiple))}
          />
        </View>
      ))}
    </View>
  );
}
