import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {formatGridTimeDisplay, normalizeGridTimeStore} from '../grid-time-format';

describe('normalizeGridTimeStore', () => {
    it('HH:mm from compact digits', () => {
        assert.equal(normalizeGridTimeStore('930'), '09:30');
        assert.equal(normalizeGridTimeStore('0930'), '09:30');
    });

    it('preserves invalid raw value', () => {
        assert.equal(normalizeGridTimeStore('ddd'), 'ddd');
    });

    it('empty string', () => {
        assert.equal(normalizeGridTimeStore(''), '');
        assert.equal(normalizeGridTimeStore('  '), '');
    });
});

describe('formatGridTimeDisplay', () => {
    it('formats valid stored values', () => {
        assert.equal(formatGridTimeDisplay('9:30'), '09:30');
        assert.equal(formatGridTimeDisplay('18:45'), '18:45');
    });

    it('shows invalid raw for validation demo', () => {
        assert.equal(formatGridTimeDisplay('ddd'), 'ddd');
    });
});
