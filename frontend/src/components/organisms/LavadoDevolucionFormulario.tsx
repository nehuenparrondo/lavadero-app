import { useState } from 'react';
import { useWashFeedback } from '../../hooks/useLavadoDevolucion';
import { Text } from '../atoms/Texto';
import { Button } from '../atoms/Boton';
import { Notice } from '../molecules/Aviso';
import { StarRating } from '../molecules/ValoracionEstrellas';

/** Valora una sola vez un lavado finalizado y conserva devoluciones históricas.
 * @param props Turno, envío previo, estrellas guardadas y recarga del detalle.
 * @returns Selector sin valor inicial o confirmación de la valoración persistida.
 */
export function WashFeedbackForm({
  appointmentId,
  sent,
  rating,
  refresh,
}: {
  appointmentId: string;
  sent: boolean;
  rating?: number | null;
  refresh: () => Promise<void>;
}) {
  const [value, setValue] = useState(0);
  const action = useWashFeedback(appointmentId, refresh);
  if (sent)
    return (
      <>
        <Text>
          {rating
            ? 'Gracias. Tu valoración quedó guardada.'
            : 'Tu devolución anterior quedó guardada.'}
        </Text>
        {Boolean(rating) && <StarRating value={rating!} />}
      </>
    );
  return (
    <>
      <Text style={{ fontWeight: '700' }}>¿Cómo quedó tu vehículo?</Text>
      <StarRating value={value} onChange={setValue} disabled={action.busy} />
      <Notice error={action.error} message={action.message} />
      <Button
        label="Enviar valoración"
        disabled={!value}
        loading={action.busy}
        onPress={() => action.send(value)}
      />
    </>
  );
}
