import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {
    jumpDateRange,
    resolveDateRangeFormat,
    resolveDateRangeFormats,
    resolveEndInitDate,
    validateDateRange,
} from '../date-range-validation';
import {
    VI_DATE_DISPLAY_FORMAT,
    VI_DATE_VALUE_FORMAT,
    VI_YEAR_MONTH_DISPLAY_FORMAT,
    VI_YEAR_MONTH_VALUE_FORMAT
} from '../datepicker-config';

describe('resolveDateRangeFormats', () => {
    it('máº·c Ä‘á»‹nh â€” display dd/MM, value YYYY/MM/DD', () => {
        assert.deepEqual(resolveDateRangeFormats(), {
            display: VI_DATE_DISPLAY_FORMAT,
            value: VI_DATE_VALUE_FORMAT,
        });
        assert.equal(resolveDateRangeFormat(), VI_DATE_VALUE_FORMAT);
    });

    it('year / yearmonth', () => {
        assert.deepEqual(resolveDateRangeFormats('year'), {display: 'YYYY', value: 'YYYY'});
        assert.deepEqual(resolveDateRangeFormats('yearmonth'), {
            display: VI_YEAR_MONTH_DISPLAY_FORMAT,
            value: VI_YEAR_MONTH_VALUE_FORMAT,
        });
    });
});

describe('validateDateRange', () => {
    const fmt = VI_DATE_VALUE_FORMAT;
    const name = 'Khoáº£ng ngÃ y';

    it('há»£p lá»‡ khi end >= start', () => {
        assert.deepEqual(validateDateRange('2024/01/01', '2024/06/30', fmt, name), {ok: true});
    });

    it('MsgB_21 khi end < start', () => {
        const r = validateDateRange('2024/06/30', '2024/01/01', fmt, name);
        assert.equal(r.ok, false);
        assert.equal(r.messageId, 'MsgB_21');
    });

    it('MsgB_22 oneMonth', () => {
        const r = validateDateRange('2024/01/01', '2024/02/05', fmt, name, 'oneMonth');
        assert.equal(r.ok, false);
        assert.equal(r.messageId, 'MsgB_22');
    });
});

describe('jumpDateRange', () => {
    const fmt = VI_DATE_VALUE_FORMAT;

    it('next month â€” giá»¯ cuá»‘i thÃ¡ng', () => {
        const r = jumpDateRange('2024/01/31', '2024/01/31', fmt, true, 'month');
        assert.equal(r.startDate, '2024/02/29');
        assert.equal(r.endDate, '2024/02/29');
    });

    it('prev year', () => {
        const r = jumpDateRange('2024/06/15', '2024/06/20', fmt, false, 'year');
        assert.equal(r.startDate, '2023/06/15');
        assert.equal(r.endDate, '2023/06/20');
    });
});

describe('resolveEndInitDate', () => {
    const fmt = VI_DATE_VALUE_FORMAT;

    it('end trÆ°á»›c start â€” tráº£ start', () => {
        const d = resolveEndInitDate('2024/06/01', '2024/01/01', fmt);
        assert.ok(d instanceof Date);
        assert.equal(d?.getFullYear(), 2024);
        assert.equal(d?.getMonth(), 5);
        assert.equal(d?.getDate(), 1);
    });
});
