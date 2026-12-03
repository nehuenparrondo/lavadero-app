/** Etiquetas descriptivas; nunca sustituyen el motivo escrito por el cliente.
 * @param classification Código enviado por el servidor.
 * @returns Interpretación orientativa del intervalo de cancelación.
 */
export function cancellationLabel(classification: string) {
  const labels: Record<string, string> = {
    possible_booking_error: 'Posible error al reservar',
    later_cancellation: 'Cancelación posterior',
    possible_unforeseen: 'Posible imprevisto',
    team: 'Cancelación del equipo',
  };
  return labels[classification] ?? 'Sin clasificación';
}

/** Expresa el intervalo registrado sin redondear diez minutos y un segundo a diez minutos.
 * @param seconds Segundos completos transcurridos desde el alta de la reserva.
 * @returns Días, horas, minutos y segundos significativos.
 */
export function cancellationElapsed(seconds: number) {
  const days = Math.floor(seconds / 86400),
    hours = Math.floor((seconds % 86400) / 3600);
  const minutes = Math.floor((seconds % 3600) / 60),
    remainder = seconds % 60;
  return [
    days ? `${days} d` : '',
    hours ? `${hours} h` : '',
    minutes ? `${minutes} min` : '',
    remainder || !seconds ? `${remainder} s` : '',
  ]
    .filter(Boolean)
    .join(' ');
}
