import type { FormFieldDefinition } from '../../types/formulario';
import { phoneDigits } from '../../utils/validacionContacto';
import { fieldInputProps } from '../../utils/propiedadesCampo';
import { DateInput } from './FechaEntrada';
import { Input } from '../atoms/Entrada';
import { ColorInput } from './ColorEntrada';
/** Ajusta teclado, límite y normalización según el campo.
 * @param props Definición, valor y callbacks del formulario.
 * @returns Entrada accesible; un teléfono pegado conserva solo hasta 17 dígitos.
 */
export function FieldInput({
  field,
  value,
  onChange,
  onBlur,
}: {
  field: FormFieldDefinition;
  value: string;
  onChange: (value: string) => void;
  onBlur?: (() => void) | undefined;
}) {
  if (field.kind === 'date')
    return <DateInput label={field.label} value={value} onChange={onChange} onBlur={onBlur} />;
  if (field.kind === 'color')
    return (
      <ColorInput
        optional={field.required === false}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
      />
    );
  return (
    <Input
      {...fieldInputProps(field)}
      accessibilityLabel={field.label}
      value={value}
      onChangeText={(text) => onChange(field.kind === 'phone' ? phoneDigits(text) : text)}
      onBlur={onBlur}
    />
  );
}
