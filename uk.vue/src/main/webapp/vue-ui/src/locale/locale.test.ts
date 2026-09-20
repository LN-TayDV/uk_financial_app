/**
 * Unit test module locale (viLocale)
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {viLocale} from './vi';

describe('viLocale â€” Æ°u tiÃªn ngÆ°á»i Viá»‡t', () => {
    it('japanEra â€” Ä‘á»‹nh dáº¡ng tiáº¿ng Viá»‡t, khÃ´ng dÃ¹ng å¹´/æœˆ/æ—¥', () => {
        assert.equal(viLocale.japanEra.formatYear('ä»¤å’Œ', 5), 'ä»¤å’Œ nÄƒm 5');
        assert.equal(viLocale.japanEra.formatYearMonth('å¹³æˆ', 31, 4), 'å¹³æˆ nÄƒm 31 thÃ¡ng 4');
        assert.equal(
            viLocale.japanEra.formatDate('æ˜­å’Œ', 64, 1, 7),
            'æ˜­å’Œ nÄƒm 64 thÃ¡ng 1 ngÃ y 7',
        );
    });

    it('time.invalidFormat â€” thÃ´ng bÃ¡o lá»—i tiáº¿ng Viá»‡t', () => {
        assert.equal(viLocale.time.invalidFormat, 'Äá»‹nh dáº¡ng khÃ´ng há»£p lá»‡');
    });

    it('runtime â€” lá»—i jQuery vÃ  i18n tiáº¿ng Viá»‡t', () => {
        assert.match(viLocale.runtime.jqueryLoadFailed, /jQuery/);
        assert.match(viLocale.runtime.jqueryUiLoadFailed, /jQuery UI/);
        assert.match(viLocale.runtime.i18nLoadFailed('/x'), /i18n/);
    });

    it('number â€” chuáº©n VN . vÃ  ,', () => {
        assert.equal(viLocale.number.groupSeparator, '.');
        assert.equal(viLocale.number.decimalSeparator, ',');
    });

    it('time â€” formatYearMonthNumeric', () => {
        assert.equal(viLocale.time.formatYearMonthNumeric(202606), '06/2026');
    });

    it('time â€” formatDayAttrWithClock cÃ³ khoáº£ng tráº¯ng', () => {
        assert.equal(viLocale.time.formatDayAttrWithClock('NgÃ y sau', '8:00'), 'NgÃ y sau 8:00');
        assert.equal(viLocale.time.formatDayAttrWithClock('', '8:00'), '8:00');
    });

    it('navigation.defaultMenu â€” Danh má»¥c', () => {
        assert.equal(viLocale.navigation.defaultMenu, 'Danh má»¥c');
    });
});
