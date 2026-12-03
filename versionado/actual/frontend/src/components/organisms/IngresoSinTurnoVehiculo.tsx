import { useState } from 'react';
import type { useWalkIn } from '../../hooks/useIngresoSinTurno';
import { Button } from '../atoms/Boton';
import { FormField } from '../molecules/FormularioCampo';
import { Card } from '../molecules/Tarjeta';
import { Text } from '../atoms/Texto';

/** Solicita solo patente y categoría; los datos de contacto son opcionales.
 * @param props Estado del ingreso presencial.
 * @returns Campos del auto con detalles adicionales plegables.
 */
export function WalkInVehicle({ m }: { m: ReturnType<typeof useWalkIn> }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <Card>
      <Text style={{ fontSize: 20, fontWeight: '700' }}>1. Identificá el vehículo</Text>
      <WalkInIdentity m={m} />
      <Button
        label={
          expanded ? 'Ocultar datos opcionales' : 'Agregar contacto u observaciones (opcional)'
        }
        variant="quiet"
        onPress={() => setExpanded(!expanded)}
      />
      {expanded && <WalkInDetails m={m} />}
    </Card>
  );
}

/** Los datos complementarios se guardan en el ingreso y las observaciones en sus notas. */
function WalkInDetails({ m }: { m: ReturnType<typeof useWalkIn> }) {
  const fields = [
    { name: 'customerName', label: 'Nombre del cliente', maxLength: 200 },
    { name: 'customerPhone', kind: 'phone' as const, label: 'Teléfono', maxLength: 17 },
    { name: 'brand', label: 'Marca', maxLength: 80 },
    { name: 'model', label: 'Modelo', maxLength: 80 },
    { name: 'notes', label: 'Observaciones', maxLength: 2000, kind: 'textarea' as const },
  ];
  return fields.map((field) => (
    <FormField
      key={field.name}
      field={{ ...field, required: false }}
      value={m.details[field.name as keyof typeof m.details]}
      onChange={(v) => m.chooseDetail(field.name as keyof typeof m.details, v)}
    />
  ));
}

/** Presenta categorías vigentes sin solicitar un vehículo de garaje. */
function WalkInType({ m }: { m: ReturnType<typeof useWalkIn> }) {
  return (
    <FormField
      field={{
        name: 'type',
        label: 'Tipo de vehículo',
        kind: 'choice',
        options: (m.types.data ?? [])
          .filter((t) => t.isActive)
          .map((t) => ({ value: t.id, label: t.name })),
      }}
      value={m.vehicleTypeId}
      onChange={m.chooseType}
    />
  );
}

/** Identidad visible sin desplegar los datos opcionales de contacto. */
function WalkInIdentity({ m }: { m: ReturnType<typeof useWalkIn> }) {
  return (
    <>
      <FormField
        field={{
          name: 'plate',
          kind: 'plate',
          label: 'Patente',
          maxLength: 20,
          placeholder: 'Ej. AB123CD',
        }}
        value={m.details.plate}
        onChange={(v) => m.chooseDetail('plate', v.toUpperCase())}
      />
      <WalkInType m={m} />
      <FormField
        field={{
          name: 'color',
          kind: 'color',
          label: 'Color',
          required: false,
          maxLength: 50,
        }}
        value={m.details.color}
        onChange={(v) => m.chooseDetail('color', v)}
      />
    </>
  );
}
