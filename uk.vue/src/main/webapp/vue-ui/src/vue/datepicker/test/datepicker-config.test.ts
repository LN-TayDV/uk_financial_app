import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {resolveDatePickerFormats, VI_YEAR_MONTH_DISPLAY_FORMAT} from '../datepicker-config';
import {getISOFormat} from '@/time/format-basic';
import {formatDayOfWeekLabelFromText, formatDayOfWeekLabelFromValue,} from '../datepicker-validation';

describe('getISOFormat', () => {
    it('giá»¯ token ddd/dddd cho dateWeek', () => {
        assert.equal(getISOFormat('YYYY/MM/DD ddd'), 'YYYY/MM/DD ddd');
        assert.equal(getISOFormat('YYYY/MM/DD dddd'), 'YYYY/MM/DD dddd');
    });
});

describe('resolveDatePickerFormats', () => {
    it('máº·c Ä‘á»‹nh â€” hiá»ƒn thá»‹ dd/MM/yyyy, model YYYY/MM/DD', () => {
        const cfg = resolveDatePickerFormats({});
        assert.equal(cfg.dateFormat, 'DD/MM/YYYY');
        assert.equal(cfg.isoFormat, 'DD/MM/YYYY');
        assert.equal(cfg.valueFormat, 'YYYY/MM/DD');
        assert.equal(cfg.hasDayOfWeek, false);
    });

    it('dateWeek â€” tÃ¡ch isoFormat vÃ  nhÃ£n thá»© ngáº¯n', () => {
        const cfg = resolveDatePickerFormats({type: 'dateWeek'});
        assert.equal(cfg.isoFormat, 'DD/MM/YYYY');
        assert.equal(cfg.valueFormat, 'YYYY/MM/DD');
        assert.equal(cfg.hasDayOfWeek, true);
        assert.equal(cfg.dayOfWeekFormat, 'ddd');
        assert.equal(cfg.dayOfWeekInputClass, 'short-day');
    });

    it('dateWeekFull â€” nhÃ£n thá»© Ä‘áº§y Ä‘á»§', () => {
        const cfg = resolveDatePickerFormats({type: 'dateWeekFull'});
        assert.equal(cfg.isoFormat, 'DD/MM/YYYY');
        assert.equal(cfg.hasDayOfWeek, true);
        assert.equal(cfg.dayOfWeekFormat, 'dddd');
        assert.equal(cfg.dayOfWeekInputClass, 'long-day');
    });

    it('yearmonth â€” hiá»ƒn thá»‹ MM/yyyy, model YYYYMM', () => {
        const cfg = resolveDatePickerFormats({type: 'yearmonth'});
        assert.equal(cfg.isoFormat, VI_YEAR_MONTH_DISPLAY_FORMAT);
        assert.equal(cfg.valueFormat, 'YYYYMM');
        assert.equal(cfg.yearMonthPicker, true);
        assert.equal(cfg.hasDayOfWeek, false);
    });
});

describe('formatDayOfWeekLabel (vi-VN)', () => {
    const weekCfg = resolveDatePickerFormats({type: 'dateWeek'});
    const weekFullCfg = resolveDatePickerFormats({type: 'dateWeekFull'});

    it('dateWeek â€EThá»© nÄƒm cho 2026/06/04', () => {
        assert.equal(formatDayOfWeekLabelFromText('2026/06/04', weekCfg), '(T5)');
        assert.equal(formatDayOfWeekLabelFromValue('2026/06/04', 'YYYY/MM/DD', weekCfg), '(T5)');
    });

    it('dateWeek â€” input dd/MM/yyyy', () => {
        assert.equal(formatDayOfWeekLabelFromText('04/06/2026', weekCfg), '(T5)');
    });

    it('dateWeekFull â€EtÃªn thá»© Ä‘áº§y Ä‘á»§', () => {
        assert.equal(formatDayOfWeekLabelFromText('2026/06/04', weekFullCfg), '(Thá»© nÄƒm)');
    });
});
