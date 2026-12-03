import { Input } from '../atoms/Entrada';
/** Búsqueda controlada, con etiqueta accesible y teclado de búsqueda.
 * @param props - Propiedades tipadas: label, value, onChange.
 * @returns Vista de SearchBar con el contrato de propiedades declarado.
 */
export function SearchBar({
  label,
  value,
  onChange,
  compact = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  compact?: boolean;
}) {
  return (
    <Input
      accessibilityLabel={label}
      placeholder={label}
      value={value}
      onChangeText={onChange}
      returnKeyType="search"
      style={
        compact
          ? { minHeight: 44, paddingVertical: 8, fontSize: 14, borderRadius: 10 }
          : undefined
      }
    />
  );
}
