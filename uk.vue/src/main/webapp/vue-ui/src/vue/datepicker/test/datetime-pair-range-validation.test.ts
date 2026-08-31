import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {viLocale} from '@/locale/vi';
import {validateDateTimeRange} from '../datetime-pair-range-validation';

describe('validateDateTimeRange', () => {
    const name = 'Khoảng thời gian';

    it('hợp lệ — model YYYY/MM/DD H:mm:ss', () => {
        assert.deepEqual(
            validateDateTimeRange('2024/01/01 9:00:00', '2024/01/02 18:00:00', name),
            {ok: true},
        );
    });

    it('hợp lệ — hiển thị DD/MM/YYYY H:mm:ss', () => {
        assert.deepEqual(
            validateDateTimeRange('01/01/2024 9:00:00', '02/01/2024 18:00:00', name),
            {ok: true},
        );
    });

    it('MsgB_21 khi end < start', () => {
        const r = validateDateTimeRange('2024/06/30 12:00:00', '2024/01/01 8:00:00', name);
        assert.equal(r.ok, false);
        assert.equal(r.messageId, 'MsgB_21');
    });

    it('maxRange vượt quá', () => {
        const r = validateDateTimeRange(
            '2024/01/01 0:00:00',
            '2026/01/02 0:00:00',
            name,
            1,
            'years',
        );
        assert.equal(r.ok, false);
        assert.equal(
            r.customMessage,
            viLocale.dateRange.maxRangeExceeded(1, viLocale.rangeUnits.years),
        );
    });
});
