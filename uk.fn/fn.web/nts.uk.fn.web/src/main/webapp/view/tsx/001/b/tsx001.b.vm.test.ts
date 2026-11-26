/**
 * TSX 001 — B: Quy đổi đa tiền tệ — Unit Tests
 * Chạy: `npm test -- --run tsx/001/b`
 */

import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {I18N_VI, I18N_EN, formatTemplate, t} from './tsx001.b.vm';

describe('TSX001B — i18n', () => {
    it('en keys match vi keys (parity)', () => {
        const viKeys = Object.keys(I18N_VI).sort();
        const enKeys = Object.keys(I18N_EN).sort();
        assert.deepEqual(enKeys, viKeys);
    });

    it('t() returns correct language strings', () => {
        assert.equal(t('TSX001B_TITLE'), 'Quy đổi đa tiền tệ');
    });

    it('formatTemplate replaces placeholders', () => {
        const result = formatTemplate('Số tiền {amount}', {amount: '1.000.000.000'});
        assert.equal(result, 'Số tiền 1.000.000.000');
    });

    it('no dev shorthand in values', () => {
        const allValues = [...Object.values(I18N_VI), ...Object.values(I18N_EN)];
        for (const val of allValues) {
            assert.doesNotMatch(val, /^[A-Z][A-Z0-9]*_[A-Z0-9_]+$/);
            assert.doesNotMatch(val, /^TODO/i);
            assert.doesNotMatch(val, /^FIXME/i);
            assert.doesNotMatch(val, /^XXX/i);
        }
    });
});
