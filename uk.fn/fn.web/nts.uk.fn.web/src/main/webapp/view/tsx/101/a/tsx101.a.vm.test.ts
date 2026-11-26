/**
 * TSX 101 — A: Metric yêu thích & dải kỳ mặc định — Unit Tests
 * Chạy: `npm test -- --run tsx/101/a`
 */

import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {I18N_VI, I18N_EN, formatTemplate, t} from './tsx101.a.vm';

describe('TSX101A — i18n', () => {
    it('en keys match vi keys (parity)', () => {
        const viKeys = Object.keys(I18N_VI).sort();
        const enKeys = Object.keys(I18N_EN).sort();
        assert.deepEqual(enKeys, viKeys);
    });

    it('t() returns correct language strings', () => {
        assert.equal(t('TSX101A_TITLE'), 'Metric yêu thích & dải kỳ mặc định');
    });

    it('formatTemplate replaces placeholders', () => {
        const result = formatTemplate('Đã chọn {count}/{max} chỉ tiêu', {count: 3, max: 8});
        assert.equal(result, 'Đã chọn 3/8 chỉ tiêu');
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
