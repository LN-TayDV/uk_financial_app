/**
 * APA 001 — A: Phân tích Phải thu & Tuổi nợ — Unit Tests
 * Chạy: `npm test -- --run apa/001/a`
 *
 * Dùng `node:test` + `node:assert` (khớp reference ACC005) để type-check sạch
 * (tránh lỗi resolve `vitest` trong ts-config-view).
 */

import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {I18N_VI, I18N_EN, formatTemplate, t} from './apa001.a.vm';

describe('APA001_A — i18n', () => {
    it('vi keys match SPEC §13 exactly (52 keys)', () => {
        const keys = Object.keys(I18N_VI);
        assert.equal(keys.length, 52);
        assert.equal(I18N_VI.APA001_1, 'Phải thu & Tuổi nợ');
        assert.equal(I18N_VI.APA001_5, 'Tổng phải thu');
        assert.equal(I18N_VI.APA001_52, 'Số ngày phải thu bình quân');
    });

    it('en keys match vi keys (parity)', () => {
        const viKeys = Object.keys(I18N_VI).sort();
        const enKeys = Object.keys(I18N_EN).sort();
        assert.deepEqual(enKeys, viKeys);
    });

    it('t() returns correct language strings', () => {
        assert.equal(t('APA001_1'), 'Phải thu & Tuổi nợ');
    });

    it('no dev shorthand in values', () => {
        // Dev shorthand = placeholder words (TODO/FIXME/XXX) hoặc key-like token có
        // underscore (vd 'APA001_99', 'SOME_KEY'). Acronym hợp lệ (DSO, VND) không tính.
        const allValues = [...Object.values(I18N_VI), ...Object.values(I18N_EN)];
        for (const val of allValues) {
            assert.doesNotMatch(val, /^TODO/i);
            assert.doesNotMatch(val, /^FIXME/i);
            assert.doesNotMatch(val, /^XXX/i);
            assert.doesNotMatch(val, /^[A-Z][A-Z0-9]*_[A-Z0-9_]+$/);
        }
    });
});

describe('APA001_A — formatTemplate', () => {
    it('replaces {var} placeholders', () => {
        const result = formatTemplate('AR for {customer} overdue {days} days', {customer: 'Cty A', days: 45});
        assert.equal(result, 'AR for Cty A overdue 45 days');
    });
});