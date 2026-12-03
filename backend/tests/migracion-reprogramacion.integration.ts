import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import type { RowDataPacket } from 'mysql2/promise';
import { database } from '../src/config/baseDeDatos.js';
import { splitSqlStatements } from '../database/separarSqlSentencias.js';
import { admin, api, client, firstSlot, future, vehicle } from './support/contexto.js';

test('migración recupera la última cancelación anterior sin inventar eventos ni duplicarlos', async () => {
  const owner = await admin(),
    customer = await client(),
    car = await vehicle(customer.accessToken);
  const { serviceId, quote } = await firstSlot(customer.accessToken, car.id, future(195));
  const a = (
    await api('post', '/appointments', customer.accessToken, {
      vehicleId: car.id,
      serviceIds: [serviceId],
      startsAt: quote.slots[0],
    }).expect(201)
  ).body.data;
  await database!.execute(
    `UPDATE turnos SET created_at='2026-01-01 12:00:00.000',
    status_id=(SELECT id FROM estados_turno WHERE code='cancelled'),cancelled_by_id=?,
    cancellation_reason='Motivo anterior a la migración.',updated_at='2026-01-04 12:00:00.000'
    WHERE id=?`,
    [customer.user.id, a.id],
  );
  await database!.execute(
    `INSERT INTO historial_estados_turno
    (appointment_id,status_id,changed_by_id,created_at)
    SELECT ?,id,?,'2026-01-03 12:00:00.000' FROM estados_turno WHERE code='cancelled'`,
    [a.id, customer.user.id],
  );
  const sql = await readFile(
    'database/migrations/022_rescheduling_and_cancellation_history.sql',
    'utf8',
  );
  for (const iteration of [1, 2]) {
    for (const statement of splitSqlStatements(sql)) await database!.query(statement);
    const [events] = await database!.query<RowDataPacket[]>(
      'SELECT * FROM cancelaciones_turno WHERE appointment_id=?',
      [a.id],
    );
    assert.equal(events.length, 1, `intento ${iteration}`);
    assert.equal(events[0]?.classification, 'possible_unforeseen');
    assert.equal(Number(events[0]?.elapsed_seconds), 172800);
    assert.equal(events[0]?.reason, 'Motivo anterior a la migración.');
  }
  const detail = (await api('get', `/appointments/${a.id}`, owner.accessToken).expect(200))
    .body.data;
  assert.equal(detail.cancellationHistory[0].cancelledAt, '2026-01-03T12:00:00.000Z');
});
