import { useState } from 'react';
import { View } from 'react-native';
import type { useAppointments } from '../../hooks/useTurnos';
import { Button } from '../atoms/Boton';
import { AppointmentClientFilter } from './TurnoClienteFiltro';
import { AppointmentEmployeeFilter } from './TurnoEmpleadoFiltro';
import { AppointmentStatusFilter } from './TurnoEstadoFiltro';
import { FilterGrid } from '../molecules/FiltroGrilla';

/** Mantiene los filtros de administración disponibles sin ocultar los resultados.
 * @param props Estado y operaciones de la agenda administrativa.
 * @returns Controles desplegables con cantidad de filtros activos.
 */
export function AppointmentAdvancedFilters({ m }: { m: ReturnType<typeof useAppointments> }) {
  const [open, setOpen] = useState(false);
  const count = [m.status, m.clientId, m.employeeId].filter(Boolean).length;
  return (
    <View style={{ gap: 8 }}>
      <Button
        label={`${open ? 'Ocultar filtros' : 'Más filtros'}${count ? ` (${count})` : ''}`}
        variant="quiet"
        size="compact"
        onPress={() => setOpen((value) => !value)}
      />
      {open && (
        <FilterGrid>
          <AppointmentStatusFilter m={m} />
          <AppointmentClientFilter m={m} />
          <AppointmentEmployeeFilter m={m} />
          {count > 0 && (
            <Button
              size="compact"
              label="Limpiar filtros"
              variant="quiet"
              onPress={m.clearAdvanced}
            />
          )}
        </FilterGrid>
      )}
    </View>
  );
}
