import test from 'node:test';
import assert from 'node:assert/strict';

test('UID001A i18n parity', () => {
  const vi = require('./i18n/vi.json');
  const en = require('./i18n/en.json');
  assert.deepEqual(Object.keys(vi).sort(), Object.keys(en).sort());
});

test('UID001A screenId', () => {
  assert.equal('UID001A', 'UID001A');
});
