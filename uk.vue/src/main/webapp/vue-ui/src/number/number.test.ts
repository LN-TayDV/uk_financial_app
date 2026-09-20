/**
 * Unit test module number
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {DEFAULT_NUMBER_FORMAT, applyFormat, formatNumber, formatMoneyCompact, getFormatter, isNumber} from './index';
import {viLocale} from '../locale/vi';

describe('isNumber', () => {
    it('số nguyên', () => {
        assert.equal(isNumber(42), true);
        assert.equal(isNumber('42'), true);
        assert.equal(isNumber('42.0'), true);
        assert.equal(isNumber('42.5'), false);
    });

    it('số thập phân', () => {
        assert.equal(isNumber(3.14, true), true);
        assert.equal(isNumber(3, true), true);
    });

    it('bỏ dấu phân cách nhóm chuẩn VN (.)', () => {
        assert.equal(
            isNumber('1.234', false, {groupseperator: viLocale.number.groupSeparator}),
            true,
        );
    });
});

describe('formatNumber — chuẩn vi-VN', () => {
    it('phân cách hàng nghìn bằng dấu chấm', () => {
        assert.equal(
            formatNumber(1234567, {formatId: 'Number_Separated', decimallength: 0}),
            '1.234.567',
        );
    });

    it('thập phân bằng dấu phẩy', () => {
        assert.equal(
            formatNumber('12,3', {decimallength: 2, decimalseperator: viLocale.number.decimalSeparator}),
            '12,30',
        );
    });

    it('DEFAULT_NUMBER_FORMAT — khớp viLocale', () => {
        assert.equal(DEFAULT_NUMBER_FORMAT.groupseperator, '.');
        assert.equal(DEFAULT_NUMBER_FORMAT.decimalseperator, ',');
    });

    it('value là number (không phải string) với decimallength khớp đúng số chữ số thập phân thực tế — không bị nhân lệch 10x', () => {
        // Regression: '.' của JS number string từng bị strip như groupSeperator,
        // gộp phần thập phân vào phần nguyên (10.7299 -> "107.299,0000").
        assert.equal(formatNumber(10.7299, {decimallength: 4}), '10,7299');
        assert.equal(formatNumber(10.729927007299231, {decimallength: 4}), '10,7299');
    });

    it('value là number với decimallength nhỏ hơn (2/1) — vẫn đúng khi có phần thập phân khác 0', () => {
        assert.equal(formatNumber(10.5, {decimallength: 2}), '10,50');
        assert.equal(formatNumber(45.6, {decimallength: 1}), '45,6');
    });

    it('value là number nguyên (không có phần thập phân) — không đổi hành vi cũ', () => {
        assert.equal(formatNumber(45, {decimallength: 2}), '45,00');
    });

    it('value là number âm với phần thập phân', () => {
        assert.equal(formatNumber(-10.7299, {decimallength: 4}), '-10,7299');
    });

    it('value là number âm với phần nguyên bằng 0 — không mất dấu âm', () => {
        // Regression: isMinus từng được tính lại bằng parseFloat(stringValue) < 0, nhưng
        // stringValue dùng ',' làm dấu thập phân nên parseFloat dừng đọc tại dấu phẩy —
        // với phần nguyên là 0, parseFloat("-0,78") = -0, mà (-0 < 0) === false trọng JS,
        // khiến dấu âm bị mất (-0.78 -> "0,78" thay vì "-0,78").
        assert.equal(formatNumber(-0.78, {decimallength: 2}), '-0,78');
        assert.equal(formatNumber(-0.05, {decimallength: 2}), '-0,05');
    });

    it('value âm làm tròn về 0 — không hiển thị dấu âm thừa', () => {
        assert.equal(formatNumber(-0.001, {decimallength: 2}), '0,00');
    });
});

describe('applyFormat', () => {
    it('Number_Separated — 1.000', () => {
        assert.equal(applyFormat('Number_Separated', '1000', getFormatter()), '1.000');
    });
});

describe('formatMoneyCompact — chuẩn vi-VN tỷ/triệu/nghìn', () => {
    it('bậc tỷ', () => {
        assert.equal(formatMoneyCompact(1_234_000_000), '1,2 tỷ ₫');
    });

    it('bậc triệu', () => {
        assert.equal(formatMoneyCompact(4_500_000), '4,5 triệu ₫');
    });

    it('bậc nghìn', () => {
        assert.equal(formatMoneyCompact(12_000), '12 nghìn ₫');
    });

    it('dưới nghìn — giữ nguyên, không rút gọn', () => {
        assert.equal(formatMoneyCompact(999), '999 ₫');
    });

    it('số âm', () => {
        assert.equal(formatMoneyCompact(-1_234_000_000), '-1,2 tỷ ₫');
    });

    it('bỏ số 0 thừa sau dấu phẩy', () => {
        assert.equal(formatMoneyCompact(2_000_000_000), '2 tỷ ₫');
    });

    it('null/undefined/NaN → —', () => {
        assert.equal(formatMoneyCompact(null as unknown as number), '—');
        assert.equal(formatMoneyCompact(undefined as unknown as number), '—');
        assert.equal(formatMoneyCompact(NaN), '—');
    });

    it('đơn vị tuỳ chỉnh', () => {
        assert.equal(formatMoneyCompact(1_500_000_000, {unit: ''}), '1,5 tỷ');
    });
});
