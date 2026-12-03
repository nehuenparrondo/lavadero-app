import { Children, useState, type PropsWithChildren } from 'react';
import { View } from 'react-native';
/** Distribuye controles con anchos iguales; en celular cada control mantiene su espacio legible.
 * @param props Controles de búsqueda, fecha u opciones de filtrado.
 * @returns Una, dos o tres columnas según el ancho real, sin tamaños de pantalla supuestos.
 */
export function FilterGrid({ children }: PropsWithChildren) {
  const [width, setWidth] = useState(0);
  const columns = width >= 720 ? 3 : width >= 280 ? 2 : 1;
  const itemWidth = width ? (width - (columns - 1) * 8) / columns : '100%';
  return (
    <View
      onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
      style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'stretch', gap: 8 }}
    >
      {Children.toArray(children).map((child, index) => (
        <View key={index} style={{ width: itemWidth }}>
          {child}
        </View>
      ))}
    </View>
  );
}
