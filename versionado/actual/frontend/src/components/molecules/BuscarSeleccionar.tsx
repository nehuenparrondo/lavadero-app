import { View } from 'react-native';
import { useSearchSelect } from '../../hooks/useBuscarSeleccionar';
import type { Choice } from '../../types/formulario';
import { Button } from '../atoms/Boton';
import { ModalPanel } from '../organisms/ModalPanel';
import { SearchBar } from './BuscarBarra';
import { SearchSelectResults } from './BuscarSeleccionarResultados';

/** Selecciona una opción en un diálogo buscable sin ocupar toda la agenda.
 * @param props Etiqueta, opciones autorizadas y valor controlado.
 * @returns Campo compacto; elegir una fila cierra el diálogo.
 */
export function SearchSelect({
  label,
  options,
  value,
  onChange,
  compact = false,
}: {
  label: string;
  options: Choice[];
  value: string;
  onChange: (value: string) => void;
  compact?: boolean;
}) {
  const m = useSearchSelect(onChange);
  return (
    <View style={{ gap: 8 }}>
      <Button
        label={`${label}: ${options.find((o) => o.value === value)?.label ?? 'Todos'}`}
        variant="secondary"
        size={compact ? 'compact' : 'regular'}
        onPress={m.show}
      />
      <ModalPanel
        visible={m.open}
        title={`Filtrar por ${label.toLowerCase()}`}
        onClose={m.close}
      >
        <SearchBar
          label={`Buscar ${label.toLowerCase()}`}
          value={m.search}
          onChange={m.setSearch}
        />
        <SearchSelectResults
          options={options}
          search={m.search}
          value={value}
          onChange={m.choose}
        />
      </ModalPanel>
    </View>
  );
}
