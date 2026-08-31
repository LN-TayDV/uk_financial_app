import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {normalizeDateKey, normalizeTimeCellToMinutes, parseHHmmToMinutes,} from '../filter-options';

describe('parseHHmmToMinutes', () => {
    it('convert HH:mm to minutes', () => {
        assert.equal(parseHHmmToMinutes('09:30'), 9 * 60 + 30);
        assert.equal(parseHHmmToMinutes('00:00'), 0);
    });

    it('invalid format returns null', () => {
        assert.equal(parseHHmmToMinutes(''), null);
        assert.equal(parseHHmmToMinutes('9'), null);
        assert.equal(parseHHmmToMinutes('9:99'), null);
    });
});

describe('normalizeTimeCellToMinutes', () => {
    it('convert HH:mm string as-is', () => {
        assert.equal(normalizeTimeCellToMinutes('10:15'), 615);
    });

    it('convert numeric BE scale to minutes', () => {
        assert.equal(normalizeTimeCellToMinutes(615), 615);
    });

    it('null stays null', () => {
        assert.equal(normalizeTimeCellToMinutes(null), null);
    });
});

describe('normalizeDateKey', () => {
    it('return YYYYMMDD string as-is', () => {
        assert.equal(normalizeDateKey('20240608'), '20240608');
    });

    it('format Date as YYYYMMDD', () => {
        const d = new Date(2024, 5, 8);
        assert.equal(normalizeDateKey(d), '20240608');
    });

    it('empty or invalid returns null', () => {
        assert.equal(normalizeDateKey(''), null);
        assert.equal(normalizeDateKey('invalid'), null);
        assert.equal(normalizeDateKey(null), null);
    });
});
