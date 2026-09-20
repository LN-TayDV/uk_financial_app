import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import type {DatePickerFormatConfig} from '../datepicker-config';
import type {DatepickerValidationContext} from '../datepicker-validation';
import {validateMinMax} from '../datepicker-validation';
import {installNtsUkResourceMock} from '../../../test/test-harness';

const baseFormats: DatePickerFormatConfig = {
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

const baseCtx: DatepickerValidationContext = {
    name: 'NgÃ y',
    required: false,
    valueType: 'date',
    acceptJapaneseCalendar: false,
    formats: baseFormats,
};

function mockInput(startDate?: string, endDate?: string): any {
    const data: Record<string, string> = {};
    if (startDate) {
        data.startDate = startDate;
    }
    if (endDate) {
        data.endDate = endDate;
    }
    return {
        data: (key: string) => data[key],
    };
}

describe('validateMinMax', () => {
    it('trong khoáº£ng â€” true, khÃ´ng setError', () => {
        installNtsUkResourceMock();
        const errors: any[] = [];
        const ok = validateMinMax(
            mockInput('2024/01/01', '2024/12/31'),
            '2024/06/15',
            baseCtx,
            'NgÃ y',
            () => errors.push('err'),
        );
        assert.equal(ok, true);
        assert.equal(errors.length, 0);
    });

    it('ngoÃ i max â€” false + setError (thÃ´ng bÃ¡o dd/MM/yyyy)', () => {
        installNtsUkResourceMock();
        const errors: any[] = [];
        const ok = validateMinMax(
            mockInput('2024/01/01', '2024/06/30'),
            '2024/12/01',
            baseCtx,
            'NgÃ y',
            (msg: any) => errors.push(msg),
        );
        assert.equal(ok, false);
        assert.equal(errors.length, 1);
        assert.equal(errors[0]?.messageId, 'MsgB_18');
        assert.deepEqual(errors[0]?.messageParams, ['NgÃ y', '01/01/2024', '30/06/2024']);
    });

    it('rá»—ng â€” bá» qua min/max', () => {
        const errors: any[] = [];
        const ok = validateMinMax(
            mockInput('2024/01/01', '2024/12/31'),
            '',
            baseCtx,
            'NgÃ y',
            () => errors.push('err'),
        );
        assert.equal(ok, true);
        assert.equal(errors.length, 0);
    });
});
