import { StyleSheet } from 'react-native';
/** Objetivos táctiles de al menos 48 puntos para seleccionar estrellas. */
export const ratingStyles = StyleSheet.create({
  group: { gap: 8 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 4 },
  option: {
    width: 48,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 12,
  },
  glyph: { fontSize: 34 },
});
