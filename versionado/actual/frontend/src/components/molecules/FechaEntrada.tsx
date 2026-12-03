import { useState } from 'react';
import { View } from 'react-native';
import { calendarLabel, validDate } from '../../utils/calendario';
import { today } from '../../utils/formato';
import { Button } from '../atoms/Boton';
import { ModalPanel } from '../organisms/ModalPanel';
import { CalendarGrid } from './CalendarioGrilla';
import { CalendarNavigation } from './CalendarioNavegacion';
/** Selección de fecha mediante calendario, con valor ISO separado de su presentación.
 * @param props Etiqueta, valor ISO y cambio/blur del formulario.
 * @returns Control accesible que evita escribir fechas ambiguas o inexistentes.
 */
export function DateInput({
  label,
  value,
  onChange,
  onBlur,
  compact = false,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: (() => void) | undefined;
  compact?: boolean;
}) {
  const { open, month, setMonth, show, choose, close } = useCalendarInput(
    value,
    onChange,
    onBlur,
  );
  return (
    <View>
      <Button
        {...dateButtonLabels(label, value, compact)}
        variant="secondary"
        size={compact ? 'compact' : 'regular'}
        {...(compact ? { icon: 'calendar' as const } : {})}
        onPress={show}
      />
      <ModalPanel
        compact
        visible={open}
        title={`Elegir ${label.toLowerCase()}`}
        onClose={close}
      >
        <CalendarNavigation month={month} onChange={setMonth} />
        <CalendarGrid month={month} value={value} onChange={choose} />
      </ModalPanel>
    </View>
  );
}

/** Abrir el mes no asigna una fecha al formulario. */
function useCalendarInput(value: string, onChange: (v: string) => void, onBlur?: () => void) {
  const [open, setOpen] = useState(false);
  const [month, setMonth] = useState(today().slice(0, 7));
  const show = () => {
    setMonth((validDate(value) ? value : today()).slice(0, 7));
    setOpen(true);
  };
  const choose = (day: string) => {
    onChange(day);
    onBlur?.();
    setOpen(false);
  };
  return { open, month, setMonth, show, choose, close: () => setOpen(false) };
}

/** Abrevia el texto visible del filtro sin perder contexto para lectores de pantalla. */
function dateButtonLabels(label: string, value: string, compact: boolean) {
  const formatted = validDate(value)
    ? compact
      ? value.split('-').reverse().join('/')
      : calendarLabel(value)
    : 'Elegir fecha';
  return {
    label: compact ? formatted : `${label}: ${formatted}`,
    accessibilityLabel: `${label}: ${formatted}`,
  };
}
