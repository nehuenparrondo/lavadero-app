/** Clasifica el intervalo exacto desde el alta; nunca afirma el motivo real del cliente.
 * @param elapsedMilliseconds Tiempo calculado con el reloj del servidor.
 * @returns Categoría orientativa según los límites acordados de 10 minutos y 48 horas.
 */
export function cancellationClassification(elapsedMilliseconds: number) {
  if (elapsedMilliseconds <= 10 * 60_000) return 'possible_booking_error';
  if (elapsedMilliseconds >= 48 * 60 * 60_000) return 'possible_unforeseen';
  return 'later_cancellation';
}
