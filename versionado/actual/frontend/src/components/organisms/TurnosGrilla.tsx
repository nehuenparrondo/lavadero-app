import type { Appointment } from '../../types/entidades';
import { agendaColumns } from '../../theme/agenda.estilos';
import { AppointmentGridRow } from '../molecules/TurnoGrillaFila';
import { DataGrid } from '../molecules/DatosGrilla';

/** Tabla operativa contenida en el ancho disponible del teléfono o escritorio.
 * @param props Turnos de la página autorizada por la API.
 * @returns Grilla con encabezado, filas pulsables y desplazamiento horizontal local.
 */
export function AppointmentsGrid({ items }: { items: Appointment[] }) {
  return (
    <DataGrid
      columns={agendaColumns}
      hint="Tocá una fila para abrir el turno. En pantallas pequeñas, deslizá la grilla hacia los lados."
    >
      {items.map((a, index) => (
        <AppointmentGridRow key={a.id} appointment={a} alternate={index % 2 === 1} />
      ))}
    </DataGrid>
  );
}
