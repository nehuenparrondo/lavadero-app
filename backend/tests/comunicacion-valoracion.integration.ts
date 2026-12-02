import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { RowDataPacket } from 'mysql2/promise';
import { database } from '../src/config/baseDeDatos.js';
import {
  admin,
  api,
  client,
  employee,
  vehicle,
  firstSlot,
  future,
  verifyWash,
} from './support/contexto.js';

test('mensaje y cancelación propios persisten y notifican con lectura individual por empleado', async () => {
  const owner = await admin(),
    customer = await client(),
    outsider = await client();
  const staff = await employee(owner.accessToken),
    peer = await employee(owner.accessToken);
  const car = await vehicle(customer.accessToken);
  const { serviceId, quote } = await firstSlot(customer.accessToken, car.id, future(231));
  const booked = (
    await api('post', '/appointments', customer.accessToken, {
      vehicleId: car.id,
      serviceIds: [serviceId],
      startsAt: quote.slots[0],
    }).expect(201)
  ).body.data;
  const path = `/appointments/${booked.id}`;
  const message = 'Voy a dejar el casco con la llave. ¿Pueden guardarlo?';
  await api('post', path + '/notes', outsider.accessToken, { body: message }).expect(404);
  await api('post', path + '/notes', customer.accessToken, { body: message }).expect(201);
  await api('post', path + '/notes', staff.accessToken, {
    body: 'Sí, lo guardamos en recepción.',
  }).expect(201);
  const detail = (await api('get', path, customer.accessToken).expect(200)).body.data;
  assert.equal(detail.notes.at(-1).body, 'Sí, lo guardamos en recepción.');
  await api('get', '/appointments/team-notices').expect(401);
  await api('get', '/appointments/team-notices', customer.accessToken).expect(403);
  const reason = 'Se rompió el vehículo y no puedo llevarlo.';
  await api('post', path + '/cancel', customer.accessToken, { reason: '   ' }).expect(400);
  await api('post', path + '/cancel', customer.accessToken, { reason }).expect(200);
  await api('post', path + '/cancel', customer.accessToken, { reason }).expect(409);
  const [notes] = await database!.query<RowDataPacket[]>(
    'SELECT body,CAST(author_id AS CHAR) author FROM notas_turno WHERE appointment_id=? ORDER BY id',
    [booked.id],
  );
  assert.equal(notes[0]!.body, message);
  assert.equal(notes[0]!.author, customer.user.id);
  const [notices] = await database!.query<RowDataPacket[]>(
    'SELECT CAST(id AS CHAR) id,kind,body FROM avisos_equipo WHERE appointment_id=? ORDER BY id',
    [booked.id],
  );
  assert.equal(notices.length, 2);
  assert.equal(notices[1]!.body, reason);
  const inbox = async (token: string) =>
    (await api('get', '/appointments/team-notices', token).expect(200)).body.data;
  const notice = (await inbox(staff.accessToken)).items.find(
    (n: { id: string }) => n.id === notices[1]!.id,
  );
  assert.equal(notice.body, reason);
  assert.equal(notice.appointmentId, booked.id);
  await api(
    'post',
    `/appointments/team-notices/${notice.id}/read`,
    customer.accessToken,
  ).expect(403);
  await api('post', `/appointments/team-notices/${notice.id}/read`, staff.accessToken).expect(
    200,
  );
  await api('post', `/appointments/team-notices/${notice.id}/read`, staff.accessToken).expect(
    200,
  );
  assert.ok(
    !(await inbox(staff.accessToken)).items.some((n: { id: string }) => n.id === notice.id),
  );
  assert.ok(
    (await inbox(peer.accessToken)).items.some((n: { id: string }) => n.id === notice.id),
  );
  assert.ok(
    (await inbox(owner.accessToken)).items.some((n: { id: string }) => n.id === notice.id),
  );
  assert.equal(
    (await api('get', path, customer.accessToken).expect(200)).body.data.cancellationReason,
    reason,
  );
});

test('valoración requiere lavado finalizado propio, persiste estrellas y evita duplicados concurrentes', async () => {
  const owner = await admin(),
    customer = await client(),
    outsider = await client();
  const staff = await employee(owner.accessToken);
  const car = await vehicle(customer.accessToken);
  const { serviceId, quote } = await firstSlot(customer.accessToken, car.id, future(232));
  const booked = (
    await api('post', '/appointments', customer.accessToken, {
      vehicleId: car.id,
      serviceIds: [serviceId],
      startsAt: quote.slots[0],
    }).expect(201)
  ).body.data;
  const path = `/appointments/${booked.id}`;
  const rating = { kind: 'feedback', appointmentId: booked.id, rating: 4 };
  await api('post', '/customer-messages', customer.accessToken, rating).expect(409);
  await api('patch', path + '/assignment', owner.accessToken, {
    employeeId: staff.user.id,
  }).expect(200);
  await api('patch', path + '/status', staff.accessToken, { status: 'in_progress' }).expect(
    200,
  );
  await verifyWash(staff.accessToken, owner.accessToken, booked.id, quote.slots[0]!);
  await api('post', '/customer-messages', outsider.accessToken, rating).expect(404);
  await api('post', '/customer-messages', staff.accessToken, rating).expect(403);
  for (const invalid of [0, 6, 1.5, '5'])
    await api('post', '/customer-messages', customer.accessToken, {
      ...rating,
      rating: invalid,
    }).expect(400);
  const outcomes = await Promise.all(
    [1, 2].map(() => api('post', '/customer-messages', customer.accessToken, rating)),
  );
  assert.deepEqual(outcomes.map((r) => r.status).sort(), [201, 409]);
  const [saved] = await database!.query<RowDataPacket[]>(
    'SELECT m.rating,m.body FROM mensajes_cliente m JOIN partes_lavado w ON w.id=m.submission_id WHERE w.appointment_id=?',
    [booked.id],
  );
  assert.equal(saved.length, 1);
  assert.equal(saved[0]!.rating, 4);
  for (const token of [customer.accessToken, staff.accessToken, owner.accessToken])
    assert.equal((await api('get', path, token).expect(200)).body.data.wash.rating, 4);
  const inbox = (await api('get', '/customer-messages', customer.accessToken).expect(200)).body
    .data;
  assert.equal(
    inbox.items.find((m: { appointmentId: string }) => m.appointmentId === booked.id).rating,
    4,
  );
});

test('grilla combina fechas inclusivas y patente; colores se validan también mediante HTTP', async () => {
  const owner = await admin(),
    customer = await client();
  const staff = await employee(owner.accessToken);
  const car = await vehicle(customer.accessToken);
  const date = future(233);
  const { serviceId, quote } = await firstSlot(customer.accessToken, car.id, date);
  const booked = (
    await api('post', '/appointments', customer.accessToken, {
      vehicleId: car.id,
      serviceIds: [serviceId],
      startsAt: quote.slots[0],
    }).expect(201)
  ).body.data;
  for (const token of [staff.accessToken, owner.accessToken]) {
    const list = (
      await api('get', '/appointments', token)
        .query({ scope: 'pending', from: date, to: date, plate: car.plate })
        .expect(200)
    ).body.data;
    assert.equal(list.total, 1);
    assert.equal(list.items[0].id, booked.id);
    assert.ok(list.items[0].clientName);
    assert.ok(list.items[0].serviceSummary);
    await api('get', '/appointments', token)
      .query({ from: date, to: '2020-01-01' })
      .expect(400);
  }
  await api('patch', `/vehicles/${car.id}`, customer.accessToken, {
    color: 'invisible123',
  }).expect(400);
  await api('patch', `/vehicles/${car.id}`, customer.accessToken, {
    color: '  plateado ',
  }).expect(200);
  assert.equal(
    (await api('get', `/vehicles/${car.id}`, customer.accessToken).expect(200)).body.data
      .color,
    'Plata',
  );
});
