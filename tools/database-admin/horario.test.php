<?php
require_once __DIR__ . '/horario.php';

/** Comprueba presentación, límites de día, precisión y reversibilidad sin conectar a una base. */
function expect_date($input, $expected, $local = true, $type = 'datetime') {
    $actual = lavadero_sql_date($input, ['type' => $type], $local);
    if ($actual !== $expected) throw new RuntimeException('Conversión temporal incorrecta: ' . var_export($input, true));
}
expect_date('2026-12-02 00:17:41', '2026-12-01 21:17:41');
expect_date('2026-11-10 13:10:00.123456', '2026-11-10 10:10:00.123456');
expect_date('2026-11-10 10:10:00.123456', '2026-11-10 13:10:00.123456', false);
expect_date('2026-12-01 23:30:00', '2026-12-02 02:30:00', false);
expect_date('2026-07-01 12:30:00.000', '2026-07-01 09:30:00.000');
expect_date('2026-12-01 12:30:00.000', '2026-12-01 09:30:00.000');
expect_date('2026-12-02 00:17:41', '2026-12-01 21:17:41', true, 'timestamp');
foreach ([null, '', '0000-00-00 00:00:00', '2026-02-31 10:00:00', '<script>', '2026-12-01', '09:30:00'] as $value) {
    expect_date($value, $value);
}
expect_date('2026-12-02 00:17:41', '2026-12-02 00:17:41', true, 'varchar');
echo "15 comprobaciones de horario correctas.\n";
