import type { PropsWithChildren } from 'react';
import { ScrollView, View } from 'react-native';
import { useTheme } from '../../hooks/useTema';
import { agendaStyles as s } from '../../theme/agenda.estilos';
import { Text } from '../atoms/Texto';

/** Mantiene el mismo contenedor, encabezado y desplazamiento en las tablas de gestión.
 * @param props Columnas de ancho fijo, ayuda visible y filas de la página actual.
 * @returns Tabla contenida en la pantalla, desplazable horizontalmente en el teléfono.
 */
export function DataGrid({
  columns,
  hint,
  children,
}: PropsWithChildren<{
  columns: readonly { label: string; width: number }[];
  hint: string;
}>) {
  const { colors } = useTheme();
  return (
    <View style={[s.container, { borderColor: colors.border }]}>
      <Text style={[s.hint, { color: colors.muted }]}>{hint}</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator contentContainerStyle={s.grow}>
        <View style={s.grow}>
          <View style={[s.header, { backgroundColor: colors.soft }]}>
            {columns.map((c) => (
              <Text key={c.label} style={[s.headerCell, { width: c.width }]}>
                {c.label}
              </Text>
            ))}
          </View>
          {children}
        </View>
      </ScrollView>
    </View>
  );
}
