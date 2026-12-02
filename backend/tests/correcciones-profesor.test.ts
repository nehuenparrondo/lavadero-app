import { test } from 'node:test';
import assert from 'node:assert/strict';
import { messageSchema } from '../src/modules/customerMessages/mensajes.esquema.js';
import { vehicleColorSchema } from '../src/utils/coloresVehiculo.js';
import { agendaDateRange } from '../src/modules/appointments/fechasAgenda.repositorio.js';
import { appointmentFilter } from '../src/modules/appointments/turnos.filtros.repositorio.js';
import { appointmentQuerySchema } from '../src/modules/appointments/turnos.esquema.js';

test('estrellas enteras obligatorias entre 1 y 5; el reclamo conserva texto obligatorio', () => {
  for (const rating of [1, 2, 3, 4, 5])
    assert.ok(
      messageSchema.safeParse({ kind: 'feedback', appointmentId: '1', rating }).success,
    );
  for (const rating of [undefined, null, 0, 6, 2.5, '5'])
    assert.equal(
      messageSchema.safeParse({ kind: 'feedback', appointmentId: '1', rating }).success,
      false,
    );
  assert.equal(messageSchema.safeParse({ kind: 'complaint', body: '   ' }).success, false);
  assert.equal(
    messageSchema.safeParse({ kind: 'complaint', body: 'Consulta', rating: 5 }).success,
    false,
  );
});

test('colores reconocidos se normalizan y números, HTML y colores inventados se rechazan', () => {
  for (const [input, expected] of [
    [' azul ', 'Azul'],
    ['MARRON', 'Marrón'],
    ['plateado', 'Plata'],
    ['Roja', 'Rojo'],
    ['BORDÓ', 'Bordó'],
  ])
    assert.equal(vehicleColorSchema.parse(input), expected);
  for (const input of ['', '123', 'Color inventado', '<script>', 'Azul123'])
    assert.equal(vehicleColorSchema.safeParse(input).success, false);
});

test('desde/hasta incluyen los días completos de Argentina y cruzan mes/año', () => {
  assert.deepEqual(
    agendaDateRange(
      { from: '2026-12-31', to: '2027-01-01' },
      'America/Argentina/Buenos_Aires',
    ),
    {
      conditions: ['a.starts_at>=?', 'a.starts_at<?'],
      values: ['2026-12-31 03:00:00.000', '2027-01-02 03:00:00.000'],
    },
  );
  assert.equal(
    agendaDateRange({ to: '2026-12-02' }, 'UTC').values[0],
    '2026-12-03 00:00:00.000',
  );
  assert.throws(() => agendaDateRange({ from: '2026-12-03', to: '2026-12-02' }, 'UTC'));
  assert.throws(() => agendaDateRange({ from: '2026-02-30' }, 'UTC'));
});

test('la búsqueda de patente combina rango y pendientes sin perder parámetros ni propiedad', () => {
  const actor = {
    id: '8',
    role: 'employee' as const,
    authVersion: 1,
    canRecordPayments: false,
  };
  const input = appointmentQuerySchema.parse({
    scope: 'pending',
    from: '2026-12-01',
    to: '2026-12-02',
    plate: 'ab-123-cd',
  });
  const filter = appointmentFilter(actor, input, 'America/Argentina/Buenos_Aires');
  assert.ok(
    filter.where.includes("s.code IN ('pending','confirmed','in_progress','awaiting_review')"),
  );
  assert.deepEqual(filter.values, [
    '%AB123CD%',
    '2026-12-01 03:00:00.000',
    '2026-12-03 03:00:00.000',
  ]);
  const own = appointmentFilter({ ...actor, role: 'client' }, input, 'UTC');
  assert.equal(own.values[0], actor.id);
});

test('una búsqueda administrativa explícita permite consultar pendientes de otro rango', () => {
  const actor = { id: '1', role: 'admin' as const, authVersion: 1, canRecordPayments: true };
  const filter = appointmentFilter(
    actor,
    appointmentQuerySchema.parse({ queue: 'requested', from: '2020-01-01', to: '2020-01-01' }),
    'UTC',
  );
  assert.deepEqual(filter.values, ['2020-01-01 00:00:00.000', '2020-01-02 00:00:00.000']);
  assert.ok(filter.where.includes("s.code IN ('pending','confirmed')"));
});
