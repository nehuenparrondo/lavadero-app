import { useState } from 'react';
import type { useAppointmentVehicle } from '../../hooks/useVehiculoTurno';
import { vehicleIdentityFields } from '../../utils/formularioVehiculo';
import { Text } from '../atoms/Texto';
import { ChoiceGroup } from '../molecules/OpcionGrupo';
import { EntityForm } from './EntidadFormulario';

/** Presenta una sola vía de carga por vez y deja fija la categoría en ambas.
 * @param props Gestor de vehículos compatibles y nombre de la categoría reservada.
 * @returns Selector de vehículo propio o formulario de alta sin categoría editable.
 */
export function VehicleAttachmentForms({
  m,
  typeName,
}: {
  m: ReturnType<typeof useAppointmentVehicle>;
  typeName: string;
}) {
  const [mode, setMode] = useState(m.compatible.length ? 'saved' : 'new');
  const useSaved = m.compatible.length > 0 && mode === 'saved';
  return (
    <>
      {m.compatible.length > 0 ? (
        <AttachmentMode value={mode} onChange={setMode} />
      ) : (
        <Text>
          No tenés vehículos guardados de tipo {typeName}. Registrá uno de esa categoría.
        </Text>
      )}
      {useSaved ? (
        <RegisteredVehicle m={m} />
      ) : (
        <NewReservationVehicle m={m} typeName={typeName} />
      )}
    </>
  );
}

/** Ofrece vehículos ya registrados del tipo reservado. */
function RegisteredVehicle({ m }: { m: ReturnType<typeof useAppointmentVehicle> }) {
  return (
    <EntityForm
      fields={[
        {
          name: 'vehicleId',
          label: 'Usar un vehículo registrado',
          kind: 'choice',
          options: m.compatible.map((v) => ({
            value: v.id,
            label: `${v.plate} · ${v.brand} ${v.model}`,
          })),
        },
      ]}
      busy={m.action.busy}
      submitLabel="Vincular vehículo"
      onSubmit={({ vehicleId }) => m.attach({ vehicleId: vehicleId! })}
    />
  );
}

/** La elección de vía no permite cambiar la categoría de la reserva. */
function AttachmentMode({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <ChoiceGroup
      compact
      value={value}
      onChange={onChange}
      options={[
        { value: 'saved', label: 'Mis vehículos' },
        { value: 'new', label: 'Registrar nuevo' },
      ]}
    />
  );
}
/** El servidor aplica el tipo reservado al guardar únicamente la identidad del nuevo vehículo. */
function NewReservationVehicle({
  m,
  typeName,
}: {
  m: ReturnType<typeof useAppointmentVehicle>;
  typeName: string;
}) {
  return (
    <>
      <Text>Nuevo vehículo · {typeName}. Se guardará con esta categoría.</Text>
      <EntityForm
        fields={vehicleIdentityFields}
        busy={m.action.busy}
        submitLabel="Agregar vehículo al turno"
        onSubmit={(vehicle) => m.attach({ vehicle })}
      />
    </>
  );
}
