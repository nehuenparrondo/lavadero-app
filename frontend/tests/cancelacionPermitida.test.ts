import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  canCancelAppointment,
  cancellationUnavailableMessage,
} from '../src/utils/cancelacionPermitida';

test('el cliente puede cancelar pendientes y confirmados sin depender del reloj o de ajustes remotos', () => {
  for (const status of ['pending', 'confirmed'] as const)
    assert.equal(canCancelAppointment({ status }, 'client'), true);
  for (const status of ['in_progress', 'awaiting_review', 'completed', 'cancelled'] as const)
    assert.equal(canCancelAppointment({ status }, 'client'), false);
  assert.equal(canCancelAppointment(null, 'client'), false);
  assert.equal(canCancelAppointment({ status: 'confirmed' }, 'employee'), false);
  assert.equal(canCancelAppointment({ status: 'in_progress' }, 'admin'), true);
});

test('una cancelación exitosa no muestra el mensaje que pide hablar con el equipo', () => {
  assert.match(cancellationUnavailableMessage('cancelled'), /ya está cancelado/u);
  assert.ok(!cancellationUnavailableMessage('cancelled').includes('equipo'));
  assert.match(cancellationUnavailableMessage('in_progress'), /ya comenzó/u);
});
