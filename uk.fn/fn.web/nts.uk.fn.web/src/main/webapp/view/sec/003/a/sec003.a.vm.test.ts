/**
 * SEC 003 — A: Danh sách theo dõi — Unit Tests
 * Chạy: `npm test -- --run sec/003/a`
 */

import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {I18N_VI, I18N_EN, formatTemplate, t} from './sec003.a.vm';

describe('SEC003_A — i18n', () => {
    it('en keys match vi keys (parity)', () => {
        const viKeys = Object.keys(I18N_VI).sort();
        const enKeys = Object.keys(I18N_EN).sort();
        assert.deepEqual(enKeys, viKeys);
    });

    it('t() returns correct language strings', () => {
        assert.equal(t('SEC003_1'), 'Danh sách theo dõi');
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

describe('SEC003_A — formatTemplate', () => {
    it('replaces {var} placeholders', () => {
        const result = formatTemplate('Watch {maCK}', {maCK: 'VNM'});
        assert.equal(result, 'Watch VNM');
    });
});
