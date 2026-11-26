/**
 * ORD 001 — A: Đặt lệnh mua/bán — Unit Tests
 * Chạy: `npm test -- --run ord/001/a`
 */

import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {I18N_VI, I18N_EN, formatTemplate, t} from './ord001.a.vm';

describe('ORD001_A — i18n', () => {
    it('en keys match vi keys (parity)', () => {
        const viKeys = Object.keys(I18N_VI).sort();
        const enKeys = Object.keys(I18N_EN).sort();
        assert.deepEqual(enKeys, viKeys);
    });

    it('t() returns correct language strings', () => {
        assert.equal(t('ORD001_1'), 'Đặt lệnh');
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

describe('ORD001_A — formatTemplate', () => {
    it('replaces {var} placeholders', () => {
        const result = formatTemplate('Order {id} for {qty} shares', {id: '123', qty: 100});
        assert.equal(result, 'Order 123 for 100 shares');
    });
});
