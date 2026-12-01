import { test } from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { execute, rows } from '../src/utils/baseDeDatos.js';
import {
  admin,
  api,
  atBusinessTime,
  client,
  employee,
  future,
  testPlate,
} from './support/contexto.js';

type Service = {
  id: string;
  code: string;
  prices: { vehicleTypeId: string; priceCents: number }[];
};
async function fixture(offset: number, codes = ['exterior', 'wax']) {
  const owner = await admin(),
    customer = await client(),
    staff = await employee(owner.accessToken, true);
  const token = customer.accessToken;
  const types = (await api('get', '/vehicle-types', token).expect(200)).body.data as {
    id: string;
    code: string;
  }[];
  const services = (await api('get', '/services', token).expect(200)).body.data as Service[];
  const type = (code: string) => types.find((t) => t.code === code)!.id;
  const selected = codes.map((code) => services.find((s) => s.code === code)!);
  const car = (
    await api('post', '/vehicles', token, {
      plate: testPlate(),
      brand: 'Toyota',
      model: 'Corolla',
      color: 'Gris',
      vehicleTypeId: type('car'),
    }).expect(201)
  ).body.data;
  const book = async (date: string) => {
    const quote = (
      await api('get', '/availability', token)
        .query({ date, vehicleId: car.id, serviceIds: selected.map((s) => s.id).join(',') })
        .expect(200)
    ).body.data;
    assert.ok(quote.slots.length, 'El fixture necesita un horario disponible.');
    return (
      await api('post', '/appointments', token, {
        startsAt: quote.slots[0],
        vehicleId: car.id,
        serviceIds: selected.map((s) => s.id),
      }).expect(201)
    ).body.data;
  };
  const date = future(offset),
    appointment = await book(date);
  const total = (id: string) =>
    selected.reduce(
      (sum, s) => sum + s.prices.find((p) => p.vehicleTypeId === id)!.priceCents,
      0,
    );
  const detail = (id = appointment.id, access = token) =>
    api('get', '/appointments/' + id, access).expect(200);
  const edit = (vehicleTypeId: string, access = token) =>
    api('patch', '/vehicles/' + car.id, access, { vehicleTypeId });
  return { owner, customer, staff, car, appointment, date, type, book, total, detail, edit };
}

test('edición propia recalcula todos los servicios, persiste categoría y deja auditoría visible', async () => {
  const f = await fixture(510);
  const outsider = await client();
  await f.edit(f.type('pickup'), outsider.accessToken).expect(404);
  const before = (await f.detail()).body.data;
  await f.edit(f.type('pickup')).expect(200);
  const after = (await f.detail()).body.data;
  assert.equal(after.vehicleTypeId, f.type('pickup'));
  assert.equal(after.totalCents, f.total(f.type('pickup')));
  assert.notEqual(after.totalCents, before.totalCents);
  assert.deepEqual(
    after.services.map((s: { name: string; durationMinutes: number }) => [
      s.name,
      s.durationMinutes,
    ]),
    before.services.map((s: { name: string; durationMinutes: number }) => [
      s.name,
      s.durationMinutes,
    ]),
  );
  const stored = await rows(
    'SELECT v.vehicle_type_id typeId,a.reserved_vehicle_type_id reservedType,(SELECT SUM(applied_price_cents) FROM servicios_turno WHERE appointment_id=a.id) total FROM vehiculos v JOIN turnos a ON a.vehicle_id=v.id WHERE a.id=?',
    [after.id],
  );
  assert.equal(String(stored[0]!.typeId), f.type('pickup'));
  assert.equal(String(stored[0]!.reservedType), f.type('pickup'));
  assert.equal(Number(stored[0]!.total), after.totalCents);
  const notes = await rows('SELECT body FROM notas_turno WHERE appointment_id=?', [after.id]);
  assert.ok(
    notes.some(
      (n) =>
        String(n.body).includes('Nueva tarifa:') &&
        String(n.body).includes(String(before.totalCents / 100)),
    ),
  );
  await api('patch', '/appointments/' + after.id + '/assignment', f.owner.accessToken, {
    employeeId: f.staff.user.id,
  }).expect(200);
  const operational = (await f.detail(after.id, f.staff.accessToken)).body.data;
  assert.equal(operational.brand, 'Toyota');
  assert.equal(operational.model, 'Corolla');
  assert.equal(operational.color, 'Gris');
  assert.equal(operational.plate, f.car.plate);
});

test('categoría incompatible revierte vehículo, precio, versión y auditoría', async () => {
  const f = await fixture(515);
  const before = (await f.detail()).body.data;
  await f.edit(f.type('motorcycle')).expect(400);
  const after = (await f.detail()).body.data;
  assert.equal(after.vehicleTypeId, f.type('car'));
  assert.equal(after.totalCents, before.totalCents);
  assert.equal(after.version, before.version);
  const car = (await api('get', '/vehicles/' + f.car.id, f.customer.accessToken).expect(200))
    .body.data;
  assert.equal(car.vehicleTypeId, f.type('car'));
  const notes = await rows('SELECT id FROM notas_turno WHERE appointment_id=?', [before.id]);
  assert.equal(notes.length, 0);
});

test('un segundo turno iniciado impide la edición y revierte también el primero sin iniciar', async () => {
  const f = await fixture(520);
  const second = await f.book(future(522));
  await api('patch', `/appointments/${second.id}/assignment`, f.owner.accessToken, {
    employeeId: f.staff.user.id,
  }).expect(200);
  await api('patch', `/appointments/${second.id}/status`, f.staff.accessToken, {
    status: 'in_progress',
  }).expect(200);
  const result = await f.edit(f.type('pickup')).expect(409);
  assert.equal(result.body.error.code, 'VEHICLE_WORK_STARTED');
  for (const id of [f.appointment.id, second.id]) {
    const a = (await f.detail(id)).body.data;
    assert.equal(a.vehicleTypeId, f.type('car'));
    assert.equal(a.totalCents, f.total(f.type('car')));
    const notes = await rows('SELECT id FROM notas_turno WHERE appointment_id=?', [id]);
    assert.equal(notes.length, 0);
  }
});

test('lavado terminado conserva contrato y pago histórico al cambiar después la categoría', async () => {
  const f = await fixture(530, ['exterior']);
  const base = '/appointments/' + f.appointment.id;
  await api('patch', base + '/assignment', f.owner.accessToken, {
    employeeId: f.staff.user.id,
  }).expect(200);
  await api('patch', base + '/status', f.staff.accessToken, { status: 'in_progress' }).expect(
    200,
  );
  await api('post', base + '/payments', f.staff.accessToken, {
    amountCents: f.appointment.totalCents,
    method: 'cash',
    idempotencyKey: randomUUID(),
  }).expect(201);
  await atBusinessTime(f.date + 'T12:00:00-03:00', () =>
    api('post', base + '/finish', f.staff.accessToken, {
      description: 'Exterior lavado y secado.',
    }).expect(200),
  );
  const before = (await f.detail()).body.data;
  await f.edit(f.type('pickup')).expect(200);
  const after = (await f.detail()).body.data;
  assert.equal(after.status, 'completed');
  assert.equal(after.vehicleTypeId, f.type('car'));
  assert.equal(after.totalCents, before.totalCents);
  assert.equal(after.paidCents, before.paidCents);
  // Caso defensivo de un cobro legado en estado confirmado: tampoco se debe repriciar.
  await execute(
    "UPDATE turnos SET status_id=(SELECT id FROM estados_turno WHERE code='confirmed') WHERE id=?",
    [after.id],
  );
  await f.edit(f.type('suv')).expect(409);
  await execute(
    "UPDATE turnos SET status_id=(SELECT id FROM estados_turno WHERE code='completed') WHERE id=?",
    [after.id],
  );
});
