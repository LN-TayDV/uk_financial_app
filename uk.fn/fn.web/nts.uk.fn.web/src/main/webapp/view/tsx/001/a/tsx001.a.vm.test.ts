/**
 * TSX 001 — A: Workspace đa kỳ — Unit Tests
 * Chạy: `npm test -- --run tsx/001/a`
 */

import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {I18N_VI, I18N_EN, formatTemplate, t} from './tsx001.a.vm';

describe('TSX001A — i18n', () => {
    it('en keys match vi keys (parity)', () => {
        const viKeys = Object.keys(I18N_VI).sort();
        const enKeys = Object.keys(I18N_EN).sort();
        assert.deepEqual(enKeys, viKeys);
    });

    it('t() returns correct language strings', () => {
        assert.equal(t('TSX001A_TITLE'), 'Workspace đa kỳ');
    });

    it('formatTemplate replaces placeholders', () => {
        const result = formatTemplate('Đã chốt kỳ {period} lúc {time} bởi {user}', {period: 'Q2-2025', time: '14:23', user: 'Nguyen Van A'});
        assert.equal(result, 'Đã chốt kỳ Q2-2025 lúc 14:23 bởi Nguyen Van A');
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
