import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { RowDataPacket } from 'mysql2/promise';
import { database } from '../src/config/baseDeDatos.js';
import {
  admin,
  api,
  client,
  employee,
  firstSlot,
  future,
  vehicle,
} from './support/contexto.js';

test('empleado y administrador recuperan el mismo ID sin perder contrato ni cancelaciones', async () => {
  const owner = await admin(),
    customer = await client(),
    staff = await employee(owner.accessToken);
  const car = await vehicle(customer.accessToken);
  const { serviceId, quote } = await firstSlot(customer.accessToken, car.id, future(180));
  const original = (
    await api('post', '/appointments', customer.accessToken, {
      vehicleId: car.id,
      serviceIds: [serviceId],
      startsAt: quote.slots[0],
    }).expect(201)
  ).body.data;
  const path = `/appointments/${original.id}`;
  await api('post', path + '/notes', customer.accessToken, {
    body: 'Conservar esta observación.',
  }).expect(201);
  await api('get', path + '/reschedule-slots', customer.accessToken)
    .query({ date: future(181) })
    .expect(403);
  await api('get', '/appointments/cancellation-history', customer.accessToken).expect(403);
  await api('get', '/appointments/cancellation-history', staff.accessToken).expect(403);
  const before = (await api('get', path, owner.accessToken).expect(200)).body.data;
  for (const actor of [staff, owner]) {
    await api('post', path + '/cancel', customer.accessToken, {
      reason: 'No puedo asistir.',
    }).expect(200);
    const cancelled = (await api('get', path, actor.accessToken).expect(200)).body.data;
    assert.equal(cancelled.canReschedule, true);
    const date = future(actor === staff ? 181 : 182);
    const slots = (
      await api('get', path + '/reschedule-slots', actor.accessToken)
        .query({ date })
        .expect(200)
    ).body.data;
    assert.ok(slots.slots.length);
    assert.ok(!('totalCents' in slots));
    await api('patch', path + '/reschedule', customer.accessToken, {
      startsAt: slots.slots[0],
      version: cancelled.version,
    }).expect(403);
    await api('patch', path + '/reschedule', actor.accessToken, {
      startsAt: slots.slots[0],
      version: cancelled.version - 1,
    }).expect(409);
    const responses = await Promise.all(
      [1, 2].map(() =>
        api('patch', path + '/reschedule', actor.accessToken, {
          startsAt: slots.slots[0],
          version: cancelled.version,
        }),
      ),
    );
    assert.deepEqual(responses.map((r) => r.status).sort(), [200, 409]);
    const current = (await api('get', path, customer.accessToken).expect(200)).body.data;
    assert.equal(current.id, original.id);
    assert.equal(current.status, 'confirmed');
    assert.equal(current.startsAt, slots.slots[0]);
    assert.equal(current.totalCents, original.totalCents);
    assert.ok(current.rescheduledAt);
    assert.equal(current.cancellationReason, null);
    assert.deepEqual(current.services, before.services);
    assert.deepEqual(current.notes, before.notes);
    assert.ok(!('cancellationHistory' in current));
    const history = (
      await api('get', '/appointments/cancellation-history', owner.accessToken).expect(200)
    ).body.data;
    assert.ok(
      history.items.some((e: { appointmentId: string }) => e.appointmentId === original.id),
    );
    assert.deepEqual(
      (
        await api('get', '/appointments/cancellation-notices', customer.accessToken).expect(
          200,
        )
      ).body.data,
      [],
    );
  }
  const detail = (await api('get', path, owner.accessToken).expect(200)).body.data;
  assert.equal(detail.cancellationHistory.length, 2);
  const [rows] = await database!.query<RowDataPacket[]>(
    'SELECT COUNT(*) total FROM turnos WHERE client_id=?',
    [customer.user.id],
  );
  assert.equal(Number(rows[0]?.total), 1);
  const [events] = await database!.query<RowDataPacket[]>(
    'SELECT COUNT(*) total FROM reprogramaciones_turno WHERE appointment_id=?',
    [original.id],
  );
  assert.equal(Number(events[0]?.total), 2);
});

test('horario ocupado, fecha pasada y turno activo rechazan reprogramación sin escrituras parciales', async () => {
  const owner = await admin(),
    customer = await client();
  const car = await vehicle(customer.accessToken),
    date = future(184);
  const { serviceId, quote } = await firstSlot(customer.accessToken, car.id, date);
  const book = async (startsAt: string) =>
    (
      await api('post', '/appointments', customer.accessToken, {
        vehicleId: car.id,
        serviceIds: [serviceId],
        startsAt,
      }).expect(201)
    ).body.data;
  const cancelled = await book(quote.slots[0]!);
  const path = `/appointments/${cancelled.id}`;
  await api('patch', path + '/reschedule', owner.accessToken, {
    startsAt: quote.slots[1],
    version: cancelled.version,
  }).expect(409);
  await api('post', path + '/cancel', customer.accessToken, {
    reason: 'Cambio de planes.',
  }).expect(200);
  await book(quote.slots[0]!);
  const previous = (await api('get', path, owner.accessToken).expect(200)).body.data;
  for (const startsAt of [quote.slots[0], '2020-01-01T12:00:00Z'])
    await api('patch', path + '/reschedule', owner.accessToken, {
      startsAt,
      version: previous.version,
    }).expect(409);
  const after = (await api('get', path, owner.accessToken).expect(200)).body.data;
  assert.equal(after.status, 'cancelled');
  assert.equal(after.startsAt, previous.startsAt);
  assert.equal(after.version, previous.version);
  assert.equal(after.rescheduledAt, null);
});

test('el tiempo se calcula desde la creación y se guarda para las tres categorías', async () => {
  const owner = await admin(),
    customer = await client(),
    car = await vehicle(customer.accessToken);
  for (const [index, seconds, classification] of [
    [0, 0, 'possible_booking_error'],
    [1, 3600, 'later_cancellation'],
    [2, 172801, 'possible_unforeseen'],
  ] as const) {
    const { serviceId, quote } = await firstSlot(
      customer.accessToken,
      car.id,
      future(187 + index),
    );
    const a = (
      await api('post', '/appointments', customer.accessToken, {
        vehicleId: car.id,
        serviceIds: [serviceId],
        startsAt: quote.slots[0],
      }).expect(201)
    ).body.data;
    await database!.execute(
      'UPDATE turnos SET created_at=TIMESTAMPADD(SECOND,?,UTC_TIMESTAMP(3)) WHERE id=?',
      [-seconds, a.id],
    );
    await api('post', `/appointments/${a.id}/cancel`, customer.accessToken, {
      reason: 'Motivo declarado.',
    }).expect(200);
    const event = (await api('get', `/appointments/${a.id}`, owner.accessToken).expect(200))
      .body.data.cancellationHistory[0];
    assert.equal(event.classification, classification);
    assert.ok(event.elapsedSeconds >= seconds);
    assert.equal(event.reason, 'Motivo declarado.');
    assert.match(event.bookedAt, /Z$/u);
    assert.match(event.cancelledAt, /Z$/u);
  }
});
