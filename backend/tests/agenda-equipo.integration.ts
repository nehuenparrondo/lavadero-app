import { test } from 'node:test';
import assert from 'node:assert/strict';
import { database } from '../src/config/baseDeDatos.js';
import {
  api,
  admin,
  client,
  employee,
  vehicle,
  firstSlot,
  future,
  verifyWash,
} from './support/contexto.js';

test('una reserva se comparte entre tres empleados activos y solo uno puede tomar el lavado', async () => {
  const owner = await admin();
  const customer = await client();
  const team = await Promise.all([1, 2, 3].map(() => employee(owner.accessToken)));
  const inactive = await employee(owner.accessToken);
  await api('patch', `/users/${inactive.user.id}`, owner.accessToken, {
    isActive: false,
  }).expect(200);
  const car = await vehicle(customer.accessToken);
  const date = future(221);
  const { serviceId, quote } = await firstSlot(customer.accessToken, car.id, date);
  const created = (
    await api('post', '/appointments', customer.accessToken, {
      vehicleId: car.id,
      serviceIds: [serviceId],
      startsAt: quote.slots[0],
    }).expect(201)
  ).body.data;
  assert.equal(created.sharedWithTeam, true);
  const path = `/appointments/${created.id}`;
  const adminView = (await api('get', path, owner.accessToken).expect(200)).body.data;
  assert.equal(adminView.employeeId, null);
  for (const worker of team) {
    const result = await api('get', '/appointments', worker.accessToken)
      .query({ scope: 'pending', date, plate: car.plate })
      .expect(200);
    const entry = result.body.data.items.find((a: { id: string }) => a.id === created.id);
    assert.ok(entry);
    assert.equal(entry.canWork, true);
    assert.equal(entry.sharedWithTeam, true);
  }
  await api('get', '/appointments', inactive.accessToken).expect(401);
  const attempts = await Promise.all(
    team
      .slice(0, 2)
      .map((worker) =>
        api('patch', path + '/status', worker.accessToken, { status: 'in_progress' }),
      ),
  );
  assert.deepEqual(attempts.map((r) => r.status).sort(), [200, 409]);
  const winner = team[attempts[0]!.status === 200 ? 0 : 1]!;
  const claimed = (await api('get', path, owner.accessToken).expect(200)).body.data;
  assert.equal(claimed.employeeId, winner.user.id);
  assert.equal(claimed.sharedWithTeam, false);
  const [counts] = await database!.query(
    'SELECT COUNT(*) total FROM turnos WHERE client_id=?',
    [customer.user.id],
  );
  assert.equal(Number((counts as { total: number }[])[0]?.total), 1);
});

test('la misma consulta del empleado muestra reservas nuevas y cancelaciones sin reutilizar caché', async () => {
  const owner = await admin();
  const customer = await client();
  const staff = await employee(owner.accessToken);
  const car = await vehicle(customer.accessToken);
  const date = future(218);
  const filters = { date, plate: car.plate, scope: 'pending' };
  const before = await api('get', '/appointments', staff.accessToken)
    .query(filters)
    .expect(200);
  assert.equal(before.headers['cache-control'], 'no-store');
  assert.equal(before.body.data.total, 0);
  const { serviceId, quote } = await firstSlot(customer.accessToken, car.id, date);
  const created = (
    await api('post', '/appointments', customer.accessToken, {
      vehicleId: car.id,
      serviceIds: [serviceId],
      startsAt: quote.slots[0],
    }).expect(201)
  ).body.data;
  const beforeTag = before.headers.etag;
  assert.ok(beforeTag);
  const updated = await api('get', '/appointments', staff.accessToken)
    .query(filters)
    .set('If-None-Match', beforeTag)
    .expect(200);
  assert.equal(updated.headers['cache-control'], 'no-store');
  assert.equal(updated.body.data.items[0].id, created.id);
  await api('post', `/appointments/${created.id}/cancel`, customer.accessToken, {
    reason: 'Cambio de planes.',
  }).expect(200);
  const updatedTag = updated.headers.etag;
  assert.ok(updatedTag);
  const cancelled = await api('get', '/appointments', staff.accessToken)
    .query(filters)
    .set('If-None-Match', updatedTag)
    .expect(200);
  assert.equal(cancelled.body.data.total, 0);
});

test('agenda compartida, asignación visible e inicio exclusivo y atómico', async () => {
  const owner = await admin();
  const customer = await client();
  const staff = await employee(owner.accessToken);
  const peer = await employee(owner.accessToken);
  const car = await vehicle(customer.accessToken);
  const date = future(60);
  const { serviceId, quote } = await firstSlot(customer.accessToken, car.id, date);
  const created = (
    await api('post', '/appointments', customer.accessToken, {
      vehicleId: car.id,
      serviceIds: [serviceId],
      startsAt: quote.slots[0],
    }).expect(201)
  ).body.data;
  assert.equal(created.status, 'confirmed');
  assert.equal(created.sharedWithTeam, true);
  await api('patch', `/appointments/${created.id}/assignment`, owner.accessToken, {
    employeeId: staff.user.id,
  }).expect(200);
  for (const worker of [staff, peer]) {
    const list = await api('get', '/appointments', worker.accessToken)
      .query({ date, history: 'false', plate: car.plate.toLowerCase() })
      .expect(200);
    assert.ok(list.body.data.items.some((item: { id: string }) => item.id === created.id));
    const summary = await api('get', '/reports/me', worker.accessToken)
      .query({ date })
      .expect(200);
    assert.ok(summary.body.data.pending > 0);
  }
  await api('patch', `/appointments/${created.id}/status`, peer.accessToken, {
    status: 'in_progress',
  }).expect(403);
  const results = await Promise.all(
    [staff, staff].map((worker) =>
      api('patch', `/appointments/${created.id}/status`, worker.accessToken, {
        status: 'in_progress',
      }),
    ),
  );
  assert.deepEqual(results.map((r) => r.status).sort(), [200, 409]);
  const privateView = (
    await api('get', `/appointments/${created.id}`, customer.accessToken).expect(200)
  ).body.data;
  assert.equal(privateView.employeeName, staff.user.firstName + ' ' + staff.user.lastName);
  assert.ok(!('employeeId' in privateView));
  const adminView = (
    await api('get', `/appointments/${created.id}`, owner.accessToken).expect(200)
  ).body.data;
  assert.equal(adminView.employeeId, staff.user.id);
  await verifyWash(staff.accessToken, owner.accessToken, created.id, quote.slots[0]!);
  for (const worker of [staff, peer]) {
    const history = await api('get', '/appointments', worker.accessToken)
      .query({ date, history: 'true' })
      .expect(200);
    assert.ok(history.body.data.items.some((item: { id: string }) => item.id === created.id));
  }
});

test('turnos pendientes anteriores siguen visibles y se pueden comenzar desde cualquier empleado', async () => {
  const owner = await admin();
  const customer = await client();
  const staff = await employee(owner.accessToken);
  const car = await vehicle(customer.accessToken);
  const { serviceId, quote } = await firstSlot(customer.accessToken, car.id, future(70));
  const created = (
    await api('post', '/appointments', customer.accessToken, {
      vehicleId: car.id,
      serviceIds: [serviceId],
      startsAt: quote.slots[0],
    }).expect(201)
  ).body.data;
  await database!.execute(
    "UPDATE turnos SET status_id=(SELECT id FROM estados_turno WHERE code='pending'),employee_id=NULL WHERE id=?",
    [created.id],
  );
  await api('get', `/appointments/${created.id}`, staff.accessToken).expect(200);
  await api('patch', `/appointments/${created.id}/status`, staff.accessToken, {
    status: 'in_progress',
  }).expect(200);
});
