import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {fmtNum, fmtPct, fmtRatio} from './fmt';

describe('fmtNum', () => {
    it('decimals=4 với giá trị có ~4 chữ số thập phân thực — không bị lệch scale (regression)', () => {
        // Trước fix: formatNumber coi '.' của String(number) như groupSeperator vi-VN
        // và strip nó, gộp phần thập phân vào phần nguyên -> "107.299,0000".
        assert.equal(fmtNum(10.729927007299231, 4), '10,7299');
    });

    it('decimals=3', () => {
        assert.equal(fmtNum(1.2345, 3), '1,234');
    });

    it('decimals=2/1 với phần thập phân khác 0 — không chỉ đúng khi giá trị là số nguyên', () => {
        assert.equal(fmtNum(10.5, 2), '10,50');
        assert.equal(fmtNum(45.6, 1), '45,6');
    });

    it('giá trị nguyên vẫn đúng như trước', () => {
        assert.equal(fmtNum(45, 2), '45,00');
    });

    it('giá trị âm', () => {
        assert.equal(fmtNum(-10.7299, 4), '-10,7299');
    });

    it('null/undefined/không hợp lệ -> —', () => {
        assert.equal(fmtNum(null, 2), '—');
        assert.equal(fmtNum(undefined, 2), '—');
        assert.equal(fmtNum(NaN, 2), '—');
    });
});

describe('fmtRatio / fmtPct — decimals mặc định qua fmtNum', () => {
    it('fmtRatio mặc định 2 lẻ', () => {
        assert.equal(fmtRatio(1.5), '1,50');
    });

    it('fmtPct mặc định 1 lẻ, không nhân 100', () => {
        assert.equal(fmtPct(12.5), '12,5%');
    });
});
