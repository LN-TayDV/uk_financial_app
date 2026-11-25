/**
 * TAX 001 — A: Quản lý thuế — Unit Tests
 * Chạy: `npm test -- --run tax/001/a`
 */

import assert from 'node:assert/strict';
import {describe, it} from 'node:test';



    it('en keys match vi keys (parity)', () => {
        const viKeys = Object.keys(I18N_VI).sort();
        const enKeys = Object.keys(I18N_EN).sort();
        assert.deepEqual(enKeys, viKeys);
    });

    it('t() returns correct language strings', () => {
        assert.equal(t('TAX001_1'), 'Quản lý thuế');
    });

    it('no dev shorthand in values', () => {
        const allValues = [...Object.values(I18N_VI), ...Object.values(I18N_EN)];
        for (const val of allValues) {
            assert.doesNotMatch(val, /^[A-Z_]+$/);
            assert.doesNotMatch(val, /^TODO/i);
            assert.doesNotMatch(val, /^FIXME/i);
            assert.doesNotMatch(val, /^XXX/i);
        }
    });
});

describe('TAX001_A — formatTemplate', () => {
    it('replaces {var} placeholders', () => {
        const result = formatTemplate('Tax {symbol}: {amount} VND', {symbol: 'VNM', amount: 1000000});
        assert.equal(result, 'Tax VNM: 1000000 VND');
    });
});
