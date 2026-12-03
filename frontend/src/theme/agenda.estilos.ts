import type { Palette } from './paletas';
import { StyleSheet } from 'react-native';
/** Columnas estables: el desplazamiento horizontal no afecta al resto de la pantalla. */
export const agendaColumns = [
  { label: 'Fecha y hora', width: 170 },
  { label: 'Cliente', width: 170 },
  { label: 'Vehículo', width: 210 },
  { label: 'Servicio', width: 230 },
  { label: 'Estado', width: 130 },
];
/** Bordes, espacios y alineaciones compartidos entre encabezado y filas. */
export const agendaStyles = StyleSheet.create({
  container: { borderWidth: 1, borderRadius: 16, overflow: 'hidden' },
  hint: { padding: 12 },
  row: { flexDirection: 'row', borderTopWidth: 1 },
  header: { flexDirection: 'row' },
  headerCell: { padding: 14, fontWeight: '700' },
  cell: { padding: 14, lineHeight: 22 },
  status: { width: 130, padding: 12, justifyContent: 'center' },
  grow: { flexGrow: 1 },
});

/** Aplica contraste del tema y realimentación táctil a una fila.
 * @param colors Paleta activa del usuario.
 * @param alternate Alternancia de filas para facilitar la lectura horizontal.
 * @param pressed Estado táctil de la fila.
 * @returns Colores semánticos de borde y superficie.
 */
export function gridRowColors(colors: Palette, alternate: boolean, pressed: boolean) {
  return {
    borderColor: colors.border,
    backgroundColor: pressed ? colors.soft : alternate ? colors.background : colors.surface,
  };
}
