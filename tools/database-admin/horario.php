<?php
/**
 * Convierte únicamente valores temporales completos; conserva precisión y datos inválidos.
 * La API y las columnas DATETIME almacenan UTC. La interfaz del gestor muestra Argentina.
 * @param mixed $value Valor original de la celda o del formulario.
 * @param array $field Metadatos de Adminer; DATE/TIME no representan instantes.
 * @param bool $toLocal true para mostrar; false para guardar una edición local como UTC.
 * @return mixed Valor convertido, o el original si no corresponde convertirlo.
 */
function lavadero_sql_date($value, array $field, $toLocal = true) {
    if (!in_array(strtolower($field['type'] ?? ''), ['datetime', 'timestamp'], true)
        || !is_string($value)
        || !preg_match('/^(\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2})(\.\d{1,6})?$/D', $value, $parts)) {
        return $value;
    }
    $utc = new DateTimeZone('UTC');
    $argentina = new DateTimeZone('America/Argentina/Buenos_Aires');
    $date = DateTimeImmutable::createFromFormat('!Y-m-d H:i:s', $parts[1], $toLocal ? $utc : $argentina);
    if (!$date || $date->format('Y-m-d H:i:s') !== $parts[1]) {
        return $value;
    }
    return $date->setTimezone($toLocal ? $argentina : $utc)->format('Y-m-d H:i:s') . ($parts[2] ?? '');
}
