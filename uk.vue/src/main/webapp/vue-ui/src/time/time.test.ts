/**
 * Unit test module time — chạy: node build/cli/run-ui-tests.cjs
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import dayjs from 'dayjs';

import {viLocale} from '../locale/vi';
import {parseTime, parseTimeWithSecond} from './parse-time';
import {formatYearMonth, formatWeekday, getISOFormat} from './format-basic';
import {JapanDate, JapanYear, JapanYearMonth} from './japan-era.optional';
import {create, parseString} from './minutesbased/duration';
import {create as createWithDay, DayAttr, parseString as parseWithDay} from './minutesbased/dayattr';

describe('parseTime', () => {
    it('định dạng H:mm', () => {
        const r = parseTime('9:05');
        assert.equal(r.success, true);
        assert.equal(r.format(), '9:05');
        assert.equal(r.toValue(), 9 * 60 + 5);
    });

    it('chuỗi số HHmm', () => {
        const r = parseTime('0930');
        assert.equal(r.success, true);
        assert.equal(r.hours, 9);
        assert.equal(r.minutes, 30);
    });

    it('giờ âm', () => {
        const r = parseTime('-1:30');
        assert.equal(r.success, true);
        assert.equal(r.minus, true);
        assert.equal(r.toValue(), -90);
    });

    it('đầu vào không hợp lệ', () => {
        assert.equal(parseTime('').success, false);
        assert.equal(parseTime('9:60').success, false);
        assert.equal(parseTime('a').success, false);
    });

    it('isMinutes — nhập theo phút', () => {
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

    it('thiếu giây — mặc định 0', () => {
        const r = parseTimeWithSecond('1:02');
        assert.equal(r.success, true);
        assert.equal(r.second, 0);
    });
});

describe('dayjs-parse — thông báo lỗi tiếng Việt', () => {
    it('MomentResult.failed() mặc định dùng viLocale.time.invalidFormat', async () => {
        const {MomentResult} = await import('./dayjs-parse');
        const invalid = dayjs('not-a-date', 'YYYY-MM-DD', true);
        const result = new MomentResult(invalid);
        result.failed();
        assert.equal(result.msg, viLocale.time.invalidFormat);
        assert.equal(result.success, false);
    });

    it('MomentResult.failed(msg) — ghi đè thông báo tùy chỉnh', async () => {
        const {MomentResult} = await import('./dayjs-parse');
        const invalid = dayjs('not-a-date', 'YYYY-MM-DD', true);
        const result = new MomentResult(invalid);
        result.failed('Lỗi tùy chỉnh');
        assert.equal(result.msg, 'Lỗi tùy chỉnh');
    });
});

describe('format-basic — vi-VN', () => {
    it('formatWeekday — thứ trọng tuần tiếng Việt', () => {
        const monday = new Date(2026, 5, 29);
        assert.equal(formatWeekday(monday, 'full'), 'Thứ hai');
        assert.equal(formatWeekday(monday, 'short'), 'T2');
    });

    it('getISOFormat — hiển thị dd/MM/yyyy', () => {
        assert.equal(getISOFormat('dd/MM/yyyy'), viLocale.time.displayDate);
        assert.equal(getISOFormat('DD/MM/YY'), viLocale.time.displayDate);
    });

    it('getISOFormat — giá trị API yyyy/mm/dd', () => {
        assert.equal(getISOFormat('date'), viLocale.time.valueDate);
        assert.equal(getISOFormat('yyyy/mm/dd'), viLocale.time.valueDate);
    });

    it('getISOFormat — datetime hiển thị VN', () => {
        assert.equal(getISOFormat('datetime'), viLocale.time.displayDateTime);
    });

    it('getISOFormat — yearmonth hiển thị MM/yyyy', () => {
        assert.equal(getISOFormat('yearmonth'), viLocale.time.displayYearMonth);
        assert.equal(getISOFormat('yyyy/mm'), viLocale.time.valueYearMonth);
    });

    it('formatYearMonth — MM/yyyy', () => {
        assert.equal(formatYearMonth(202606), '06/2026');
        assert.equal(formatYearMonth(202601), '01/2026');
    });
});

describe('japan-era — toString tiếng Việt', () => {
    it('JapanYear', () => {
        const y = new JapanYear('令和', 6);
        assert.equal(y.toString(), viLocale.japanEra.formatYear('令和', 6));
        assert.doesNotMatch(y.toString(), /年/);
    });

    it('JapanYearMonth', () => {
        const ym = new JapanYearMonth('平成', 31, 4);
        assert.equal(ym.toString(), viLocale.japanEra.formatYearMonth('平成', 31, 4));
        assert.doesNotMatch(ym.toString(), /月/);
    });

    it('JapanDate', () => {
        const d = new JapanDate('昭和', 64, 1, 7);
        assert.equal(d.toString(), viLocale.japanEra.formatDate('昭和', 64, 1, 7));
        assert.doesNotMatch(d.toString(), /日/);
    });
});

describe('minutesbased duration', () => {
    it('parseString H:mm', () => {
        const r = parseString('2:30');
        assert.equal(r.success, true);
        assert.equal(r.toValue(), 150);
        assert.equal(r.format(), '2:30');
    });

    it('parseString HHmm — chuỗi số', () => {
        const r = parseString('0130');
        assert.equal(r.success, true);
        assert.equal(r.hours, 1);
        assert.equal(r.minutes, 30);
    });

    it('phút >= 60 — thất bại', () => {
        assert.equal(parseString('1:60').success, false);
    });

    it('create', () => {
        const d = create(90);
        assert.equal(d.asMinutes, 90);
        assert.equal(d.text, '1:30');
    });
});

describe('minutesbased dayattr', () => {
    it('tiền tố cùng ngày', () => {
        const r = parseWithDay(`${viLocale.dayAttr.presentDay} 9:00`);
        assert.equal(r.success, true);
        assert.equal(r.asMinutes, 9 * 60);
    });

    it('offset ngày sau', () => {
        const r = parseWithDay(`${viLocale.dayAttr.nextDay} 1:00`);
        assert.equal(r.success, true);
        assert.equal(r.asMinutes, 24 * 60 + 60);
    });

    it('create có dayAttr', () => {
        const t = createWithDay(9 * 60);
        assert.equal(t.dayAttr, DayAttr.THE_PRESENT_DAY);
        assert.ok(t.fullText.includes(viLocale.dayAttr.presentDay));
    });
});
