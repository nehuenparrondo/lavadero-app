import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cancellationClassification } from '../src/modules/appointments/cancelacionTiempo.js';
import { rescheduleSchema } from '../src/modules/appointments/reprogramacion.esquema.js';
import { assertTransition } from '../src/modules/appointments/transiciones.js';

test('clasificación: diez minutos incluidos, intervalo intermedio y cuarenta y ocho horas incluidas', () => {
  for (const elapsed of [0, 1, 599999, 600000])
    assert.equal(cancellationClassification(elapsed), 'possible_booking_error');
  for (const elapsed of [600001, 86400000, 172799999])
    assert.equal(cancellationClassification(elapsed), 'later_cancellation');
  for (const elapsed of [172800000, 259200000])
    assert.equal(cancellationClassification(elapsed), 'possible_unforeseen');
});

test('reprogramar exige fecha con zona y versión; no permite elegir otro ID, servicios o autor', () => {
  const valid = { startsAt: '2027-01-04T09:30:00-03:00', version: 2 };
  assert.ok(rescheduleSchema.safeParse(valid).success);
  for (const value of [
    { startsAt: valid.startsAt },
    { ...valid, version: -1 },
    { ...valid, version: '2' },
    { ...valid, startsAt: '2027-01-04T09:30:00' },
    { ...valid, id: '9' },
    { ...valid, actorId: '1' },
    { ...valid, serviceIds: ['1'] },
  ])
    assert.equal(rescheduleSchema.safeParse(value).success, false);
  for (const role of ['client', 'employee', 'admin'] as const)
    assert.throws(() => assertTransition('cancelled', 'confirmed', role));
});
