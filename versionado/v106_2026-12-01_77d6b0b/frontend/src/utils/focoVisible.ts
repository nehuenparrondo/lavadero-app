/** Calcula el movimiento mínimo para mantener un campo encima del teclado y del flotante.
 * @param field Límites del campo en coordenadas de la ventana de layout.
 * @param top Inicio visible compartido entre la ventana visual y el contenedor.
 * @param bottom Fin visible compartido entre ventana visual y contenedor.
 * @returns Desplazamiento vertical; cero si ya se puede editar sin taparlo.
 */
export function focusScrollDelta(
  field: { top: number; bottom: number },
  top: number,
  bottom: number,
) {
  const start = top + 16;
  const end = bottom - 80;
  if (end <= start) return 0;
  if (field.bottom - field.top > end - start) return field.top - start;
  if (field.bottom > end + 1) return field.bottom - end;
  if (field.top < start - 1) return field.top - start;
  return 0;
}
