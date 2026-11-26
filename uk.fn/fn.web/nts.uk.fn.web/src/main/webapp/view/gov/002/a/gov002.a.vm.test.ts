/**
 * GOV 002 — A: Trạng thái Hợp nhất — Unit Tests
 * Chạy: `npm test -- --run gov/002/a`
 */

import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {I18N_VI, I18N_EN, formatTemplate, t} from './gov002.a.vm';

describe('GOV002_A — i18n', () => {
    it('en keys match vi keys (parity)', () => {
        const viKeys = Object.keys(I18N_VI).sort();
        const enKeys = Object.keys(I18N_EN).sort();
        assert.deepEqual(enKeys, viKeys);
    });

    it('t() returns correct language strings', () => {
        assert.equal(t('GOV002_1'), 'Trạng thái Hợp nhất');
    });

    it('formatTemplate replaces placeholders', () => {
        const result = formatTemplate('Trạng thái {status}', {status: 'Hoàn thành'});
        assert.equal(result, 'Trạng thái Hoàn thành');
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
