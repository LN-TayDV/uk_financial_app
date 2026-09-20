import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {datePickerUiFormat, formatGridDateDisplay, normalizeGridDateStore,} from '../grid-date-format';

describe('formatGridDateDisplay', () => {
    it('ymd — YYYYMMDD → dd/MM/yyyy', () => {
        assert.equal(formatGridDateDisplay('20240608', 'ymd'), '08/06/2024');
    });

    it('ymd — YYYY/M/D → dd/MM/yyyy', () => {
        assert.equal(formatGridDateDisplay('2024/6/8', 'ymd'), '08/06/2024');
    });

    it('ym — YYYYMM format with slashes', () => {
        assert.equal(formatGridDateDisplay('202406', 'ym'), '2024/06');
    });

    it('empty string returns empty', () => {
        assert.equal(formatGridDateDisplay(''), '');
        assert.equal(formatGridDateDisplay(null), '');
    });
});

describe('normalizeGridDateStore', () => {
    it('ymd — dd/MM/yyyy → YYYYMMDD', () => {
        assert.equal(normalizeGridDateStore('08/06/2024', 'ymd'), '20240608');
    });

    it('ymd — YYYY/M/D normalize to YYYYMMDD', () => {
        assert.equal(normalizeGridDateStore('2024/6/8', 'ymd'), '20240608');
    });

    it('ym — YYYY/M normalize to YYYYMM', () => {
        assert.equal(normalizeGridDateStore('2024/6', 'ym'), '202406');
    });

    it('y — strip slashes', () => {
        assert.equal(normalizeGridDateStore('2024/', 'y'), '2024');
    });

    it('empty string returns empty', () => {
        assert.equal(normalizeGridDateStore('  '), '');
    });
});

describe('datePickerUiFormat', () => {
    it('format kind UI format by kind', () => {
        assert.equal(datePickerUiFormat('y'), 'YYYY');
        assert.equal(datePickerUiFormat('ym'), 'YYYY/MM');
        assert.equal(datePickerUiFormat('ymd'), 'DD/MM/YYYY');
        assert.equal(datePickerUiFormat('YYYY/MM/DD'), 'DD/MM/YYYY');
    });
});
