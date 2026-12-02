import { test } from 'node:test';
import assert from 'node:assert/strict';
import { homeDestination } from '../src/utils/inicioDestino';

test('logo y entrada regresan al menú autorizado de los tres roles', () => {
  assert.equal(homeDestination('admin'), '/(admin)/dashboard');
  assert.equal(homeDestination('employee'), '/(employee)/agenda');
  assert.equal(homeDestination('client'), '/(client)/home');
  assert.equal(homeDestination(), '/sign-in');
});
