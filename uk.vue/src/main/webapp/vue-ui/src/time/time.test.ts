/**
 * Unit test module time â€” cháº¡y: node build/cli/run-ui-tests.cjs
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import dayjs from 'dayjs';

import {viLocale} from '../locale/vi';
import {parseTime, parseTimeWithSecond} from './parse-time';
import {formatYearMonth, formatWeekday, getISOFormat} from './format-basic';
import {JapanDate, JapanYear, JapanYearMonth} from './japan-era';
import {create, parseString} from './minutesbased/duration';
import {create as createWithDay, DayAttr, parseString as parseWithDay} from './minutesbased/dayattr';

describe('parseTime', () => {
    it('Ä‘á»‹nh dáº¡ng H:mm', () => {
        const r = parseTime('9:05');
        assert.equal(r.success, true);
        assert.equal(r.format(), '9:05');
        assert.equal(r.toValue(), 9 * 60 + 5);
    });

    it('chuá»—i sá»‘ HHmm', () => {
        const r = parseTime('0930');
        assert.equal(r.success, true);
        assert.equal(r.hours, 9);
        assert.equal(r.minutes, 30);
    });

    it('giá» Ã¢m', () => {
        const r = parseTime('-1:30');
        assert.equal(r.success, true);
        assert.equal(r.minus, true);
        assert.equal(r.toValue(), -90);
    });

    it('Ä‘áº§u vÃ o khÃ´ng há»£p lá»‡', () => {
        assert.equal(parseTime('').success, false);
        assert.equal(parseTime('9:60').success, false);
        assert.equal(parseTime('a').success, false);
    });

    it('isMinutes â€” nháº­p theo phÃºt', () => {
        const r = parseTime(90, true);
        assert.equal(r.success, true);
        assert.equal(r.hours, 1);
        assert.equal(r.minutes, 30);
    });
});

describe('parseTimeWithSecond', () => {
    it('H:mm:ss', () => {
        const r = parseTimeWithSecond('1:02:03');
        assert.equal(r.success, true);
        assert.equal(r.format(), '1:02:03');
        assert.equal(r.toValue(), 3723);
    });

    it('thiáº¿u giÃ¢y â€” máº·c Ä‘á»‹nh 0', () => {
        const r = parseTimeWithSecond('1:02');
        assert.equal(r.success, true);
        assert.equal(r.second, 0);
    });
});

describe('dayjs-parse â€” thÃ´ng bÃ¡o lá»—i tiáº¿ng Viá»‡t', () => {
    it('MomentResult.failed() máº·c Ä‘á»‹nh dÃ¹ng viLocale.time.invalidFormat', async () => {
        const {MomentResult} = await import('./dayjs-parse');
        const invalid = dayjs('not-a-date', 'YYYY-MM-DD', true);
        const result = new MomentResult(invalid);
        result.failed();
        assert.equal(result.msg, viLocale.time.invalidFormat);
        assert.equal(result.success, false);
    });

    it('MomentResult.failed(msg) â€” ghi Ä‘Ã¨ thÃ´ng bÃ¡o tÃ¹y chá»‰nh', async () => {
        const {MomentResult} = await import('./dayjs-parse');
        const invalid = dayjs('not-a-date', 'YYYY-MM-DD', true);
        const result = new MomentResult(invalid);
        result.failed('Lá»—i tÃ¹y chá»‰nh');
        assert.equal(result.msg, 'Lá»—i tÃ¹y chá»‰nh');
    });
});

describe('format-basic â€” vi-VN', () => {
    it('formatWeekday â€” thá»© trong tuáº§n tiáº¿ng Viá»‡t', () => {
        const monday = new Date(2026, 5, 29);
        assert.equal(formatWeekday(monday, 'full'), 'Thá»© hai');
        assert.equal(formatWeekday(monday, 'short'), 'T2');
    });

    it('getISOFormat â€” hiá»ƒn thá»‹ dd/MM/yyyy', () => {
        assert.equal(getISOFormat('dd/MM/yyyy'), viLocale.time.displayDate);
        assert.equal(getISOFormat('DD/MM/YY'), viLocale.time.displayDate);
    });

    it('getISOFormat â€” giÃ¡ trá»‹ API yyyy/mm/dd', () => {
        assert.equal(getISOFormat('date'), viLocale.time.valueDate);
        assert.equal(getISOFormat('yyyy/mm/dd'), viLocale.time.valueDate);
    });

    it('getISOFormat â€” datetime hiá»ƒn thá»‹ VN', () => {
        assert.equal(getISOFormat('datetime'), viLocale.time.displayDateTime);
    });

    it('getISOFormat â€” yearmonth hiá»ƒn thá»‹ MM/yyyy', () => {
        assert.equal(getISOFormat('yearmonth'), viLocale.time.displayYearMonth);
        assert.equal(getISOFormat('yyyy/mm'), viLocale.time.valueYearMonth);
    });

    it('formatYearMonth â€” MM/yyyy', () => {
        assert.equal(formatYearMonth(202606), '06/2026');
        assert.equal(formatYearMonth(202601), '01/2026');
    });
});

describe('japan-era â€” toString tiáº¿ng Viá»‡t', () => {
    it('JapanYear', () => {
        const y = new JapanYear('ä»¤å’Œ', 6);
        assert.equal(y.toString(), viLocale.japanEra.formatYear('ä»¤å’Œ', 6));
        assert.doesNotMatch(y.toString(), /å¹´/);
    });

    it('JapanYearMonth', () => {
        const ym = new JapanYearMonth('å¹³æˆ', 31, 4);
        assert.equal(ym.toString(), viLocale.japanEra.formatYearMonth('å¹³æˆ', 31, 4));
        assert.doesNotMatch(ym.toString(), /æœˆ/);
    });

    it('JapanDate', () => {
        const d = new JapanDate('æ˜­å’Œ', 64, 1, 7);
        assert.equal(d.toString(), viLocale.japanEra.formatDate('æ˜­å’Œ', 64, 1, 7));
        assert.doesNotMatch(d.toString(), /æ—¥/);
    });
});

describe('minutesbased duration', () => {
    it('parseString H:mm', () => {
        const r = parseString('2:30');
        assert.equal(r.success, true);
        assert.equal(r.toValue(), 150);
        assert.equal(r.format(), '2:30');
    });

    it('parseString HHmm â€” chuá»—i sá»‘', () => {
        const r = parseString('0130');
        assert.equal(r.success, true);
        assert.equal(r.hours, 1);
        assert.equal(r.minutes, 30);
    });

    it('phÃºt >= 60 â€” tháº¥t báº¡i', () => {
        assert.equal(parseString('1:60').success, false);
    });

    it('create', () => {
        const d = create(90);
        assert.equal(d.asMinutes, 90);
        assert.equal(d.text, '1:30');
    });
});

describe('minutesbased dayattr', () => {
    it('tiá»n tá»‘ cÃ¹ng ngÃ y', () => {
        const r = parseWithDay(`${viLocale.dayAttr.presentDay} 9:00`);
        assert.equal(r.success, true);
        assert.equal(r.asMinutes, 9 * 60);
    });

    it('offset ngÃ y sau', () => {
        const r = parseWithDay(`${viLocale.dayAttr.nextDay} 1:00`);
        assert.equal(r.success, true);
        assert.equal(r.asMinutes, 24 * 60 + 60);
    });

    it('create cÃ³ dayAttr', () => {
        const t = createWithDay(9 * 60);
        assert.equal(t.dayAttr, DayAttr.THE_PRESENT_DAY);
        assert.ok(t.fullText.includes(viLocale.dayAttr.presentDay));
    });
});
