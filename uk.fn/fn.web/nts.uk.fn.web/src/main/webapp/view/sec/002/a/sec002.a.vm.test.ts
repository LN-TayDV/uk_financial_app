/**
 * SEC 002 — A: Chi tiết chứng khoán — Unit Tests
 * Chạy: `npm test -- --run sec/002/a`
 */

import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {I18N_VI, I18N_EN, formatTemplate, t} from './sec002.a.vm';

describe('SEC002_A — i18n', () => {
    it('en keys match vi keys (parity)', () => {
        const viKeys = Object.keys(I18N_VI).sort();
        const enKeys = Object.keys(I18N_EN).sort();
        assert.deepEqual(enKeys, viKeys);
    });

    it('t() returns correct language strings', () => {
        assert.equal(t('SEC002_1'), 'Chi tiết chứng khoán');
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

describe('SEC002_A — formatTemplate', () => {
    it('replaces {var} placeholders', () => {
        const result = formatTemplate('Detail for {maCK}', {maCK: 'VNM'});
        assert.equal(result, 'Detail for VNM');
    });
});
