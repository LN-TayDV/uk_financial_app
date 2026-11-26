/**
 * TSX 002 — A: Ma trận chỉ tiêu × kỳ — Unit Tests
 * Chạy: `npm test -- --run tsx/002/a`
 */

import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {I18N_VI, I18N_EN, formatTemplate, t} from './tsx002.a.vm';

describe('TSX002A — i18n', () => {
    it('en keys match vi keys (parity)', () => {
        const viKeys = Object.keys(I18N_VI).sort();
        const enKeys = Object.keys(I18N_EN).sort();
        assert.deepEqual(enKeys, viKeys);
    });

    it('t() returns correct language strings', () => {
        assert.equal(t('TSX002A_TITLE'), 'Ma trận chỉ tiêu × kỳ');
    });

    it('formatTemplate replaces placeholders', () => {
        const result = formatTemplate('Mức {level}', {level: 3});
        assert.equal(result, 'Mức 3');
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
