import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import type {DatepickerValidationContext} from '../datepicker-validation';
import {
    createDatepickerValidator,
    formatDatepickerDisplayText,
    parsedValueToDisplayDate,
} from '../datepicker-validation';
import type {DatePickerFormatConfig} from '../datepicker-config';

const ddMmYyyyFormats: DatePickerFormatConfig = {
    dateFormat: 'DD/MM/YYYY',
    valueFormat: 'YYYY/MM/DD',
    isoFormat: 'DD/MM/YYYY',
    hasDayOfWeek: false,
    dayOfWeekFormat: '',
    dayOfWeekInputClass: '',
    fiscalYear: false,
    yearMonthPicker: false,
    yearOnlyPicker: false,
};

const ddMmYyyyCtx: DatepickerValidationContext = {
    name: 'NgÃ y',
    required: false,
    valueType: 'string',
    acceptJapaneseCalendar: false,
    formats: ddMmYyyyFormats,
};

describe('formatDatepickerDisplayText', () => {
    it('giá»¯ sá»‘ 0 Ä‘áº§u ngÃ y dd/MM/yyyy', () => {
        assert.equal(
            formatDatepickerDisplayText('2026/04/09', 'YYYY/MM/DD', 'DD/MM/YYYY'),
            '09/04/2026',
        );
    });
});

describe('createDatepickerValidator DD/MM/YYYY', () => {
    const validator = createDatepickerValidator(ddMmYyyyCtx);

    it('cháº¥p nháº­n 09/04/2026', () => {
        const result = validator.validate('09/04/2026');
        assert.equal(result.isValid, true);
        assert.equal(result.parsedValue, '2026/04/09');
    });

    it('cháº¥p nháº­n 9/04/2026 (má»™t chá»¯ sá»‘ ngÃ y)', () => {
        const result = validator.validate('9/04/2026');
        assert.equal(result.isValid, true);
        assert.equal(result.parsedValue, '2026/04/09');
    });
});

describe('parsedValueToDisplayDate', () => {
    it('model YYYY/MM/DD â†’ Date local', () => {
        const d = parsedValueToDisplayDate('2026/04/09', ddMmYyyyCtx);
        assert.ok(d instanceof Date);
        assert.equal(d?.getFullYear(), 2026);
        assert.equal(d?.getMonth(), 3);
        assert.equal(d?.getDate(), 9);
    });
});
