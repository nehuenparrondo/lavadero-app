import { useState } from 'react';
import { vehicleColors } from '../constants/vehiculoColores';
/** Publica solamente nombres del catálogo vigente y conserva el valor cuando se cancela.
 * @param onChange Guarda el nombre autorizado en el formulario.
 * @param onBlur Notifica el cierre de la interacción.
 * @returns Visibilidad y acciones del selector de color.
 */
export function useVehicleColor(onChange: (value: string) => void, onBlur?: () => void) {
  const [open, setOpen] = useState(false);
  const close = () => {
    setOpen(false);
    onBlur?.();
  };
  const choose = (name: string) => {
    if (!vehicleColors.includes(name)) return;
    onChange(name);
    close();
  };
  return { open, show: () => setOpen(true), close, choose };
}
