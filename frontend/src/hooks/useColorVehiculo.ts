import { useState } from 'react';
/** Mantiene el borrador dentro del diálogo y solo publica un color al elegir o guardar.
 * @param value Nombre actual del campo, incluidos colores personalizados anteriores.
 * @param onChange Publica el nombre que se enviará a la API.
 * @param onBlur Notifica que terminó la interacción con el campo.
 * @returns Visibilidad, borrador y acciones que conservan el valor al cancelar.
 */
export function useVehicleColor(
  value: string,
  onChange: (value: string) => void,
  onBlur?: () => void,
) {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(value);
  const show = () => {
    setDraft(value);
    setOpen(true);
  };
  const close = () => {
    setOpen(false);
    onBlur?.();
  };
  const choose = (name: string) => {
    const color = name.trim();
    if (!color || color.length > 50) return;
    onChange(color);
    close();
  };
  return { open, draft, setDraft, show, close, choose };
}
