import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cancellationElapsed, cancellationLabel } from '../src/utils/cancelacionTiempo';
import { restoreDestination } from '../src/utils/restaurarDestino';

test('el administrador ve tiempos completos y categorías orientativas sin afirmar un motivo', () => {
  assert.equal(cancellationElapsed(0), '0 s');
  assert.equal(cancellationElapsed(601), '10 min 1 s');
  assert.equal(cancellationElapsed(172800), '2 d');
  assert.equal(cancellationElapsed(176461), '2 d 1 h 1 min 1 s');
  assert.equal(cancellationLabel('possible_booking_error'), 'Posible error al reservar');
  assert.equal(cancellationLabel('possible_unforeseen'), 'Posible imprevisto');
  assert.equal(cancellationLabel('later_cancellation'), 'Cancelación posterior');
});

test('el historial de cancelaciones solo se restaura en administración', () => {
  assert.equal(
    restoreDestination('/cancellation-history', 'admin'),
    '/(admin)/cancellation-history',
  );
  for (const role of ['client', 'employee'] as const)
    assert.equal(restoreDestination('/cancellation-history', role), '/');
});
