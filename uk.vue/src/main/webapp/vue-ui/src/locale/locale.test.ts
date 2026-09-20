/**
 * Unit test module locale (viLocale)
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {viLocale} from './vi';

describe('viLocale — ưu tiên người Việt', () => {
    it('japanEra — định dạng tiếng Việt, không dùng 年/月/日', () => {
        assert.equal(viLocale.japanEra.formatYear('令和', 5), '令和 năm 5');
        assert.equal(viLocale.japanEra.formatYearMonth('平成', 31, 4), '平成 năm 31 tháng 4');
        assert.equal(
            viLocale.japanEra.formatDate('昭和', 64, 1, 7),
            '昭和 năm 64 tháng 1 ngày 7',
        );
    });

    it('time.invalidFormat — thông báo lỗi tiếng Việt', () => {
        assert.equal(viLocale.time.invalidFormat, 'Định dạng không hợp lệ');
    });

    it('runtime — lỗi jQuery và i18n tiếng Việt', () => {
        assert.match(viLocale.runtime.jqueryLoadFailed, /jQuery/);
        assert.match(viLocale.runtime.jqueryUiLoadFailed, /jQuery UI/);
        assert.match(viLocale.runtime.i18nLoadFailed('/x'), /i18n/);
    });

    it('number — chuẩn VN . và ,', () => {
        assert.equal(viLocale.number.groupSeparator, '.');
        assert.equal(viLocale.number.decimalSeparator, ',');
    });

    it('time — formatYearMonthNumeric', () => {
        assert.equal(viLocale.time.formatYearMonthNumeric(202606), '06/2026');
    });

    it('time — formatDayAttrWithClock có khoảng trắng', () => {
        assert.equal(viLocale.time.formatDayAttrWithClock('Ngày sau', '8:00'), 'Ngày sau 8:00');
        assert.equal(viLocale.time.formatDayAttrWithClock('', '8:00'), '8:00');
    });

    it('navigation.defaultMenu — Danh mục', () => {
        assert.equal(viLocale.navigation.defaultMenu, 'Danh mục');
    });
});
