/**
 * Unit test module number
 */
import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {DEFAULT_NUMBER_FORMAT, applyFormat, formatNumber, formatMoneyCompact, getFormatter, isNumber} from './index';
import {viLocale} from '../locale/vi';

describe('isNumber', () => {
    it('sá»‘ nguyÃªn', () => {
        assert.equal(isNumber(42), true);
        assert.equal(isNumber('42'), true);
        assert.equal(isNumber('42.0'), true);
        assert.equal(isNumber('42.5'), false);
    });

    it('sá»‘ tháº­p phÃ¢n', () => {
        assert.equal(isNumber(3.14, true), true);
        assert.equal(isNumber(3, true), true);
    });

    it('bá» dáº¥u phÃ¢n cÃ¡ch nhÃ³m chuáº©n VN (.)', () => {
        assert.equal(
            isNumber('1.234', false, {groupseperator: viLocale.number.groupSeparator}),
            true,
        );
    });
});

describe('formatNumber â€” chuáº©n vi-VN', () => {
    it('phÃ¢n cÃ¡ch hÃ ng nghÃ¬n báº±ng dáº¥u cháº¥m', () => {
        assert.equal(
            formatNumber(1234567, {formatId: 'Number_Separated', decimallength: 0}),
            '1.234.567',
        );
    });

    it('tháº­p phÃ¢n báº±ng dáº¥u pháº©y', () => {
        assert.equal(
            formatNumber('12,3', {decimallength: 2, decimalseperator: viLocale.number.decimalSeparator}),
            '12,30',
        );
    });

    it('DEFAULT_NUMBER_FORMAT â€” khá»›p viLocale', () => {
        assert.equal(DEFAULT_NUMBER_FORMAT.groupseperator, '.');
        assert.equal(DEFAULT_NUMBER_FORMAT.decimalseperator, ',');
    });

    it('value lÃ  number (khÃ´ng pháº£i string) vá»›i decimallength khá»›p Ä‘Ãºng sá»‘ chá»¯ sá»‘ tháº­p phÃ¢n thá»±c táº¿ â€” khÃ´ng bá»‹ nhÃ¢n lá»‡ch 10x', () => {
        // Regression: '.' cá»§a JS number string tá»«ng bá»‹ strip nhÆ° groupSeperator,
        // gá»™p pháº§n tháº­p phÃ¢n vÃ o pháº§n nguyÃªn (10.7299 -> "107.299,0000").
        assert.equal(formatNumber(10.7299, {decimallength: 4}), '10,7299');
        assert.equal(formatNumber(10.729927007299231, {decimallength: 4}), '10,7299');
    });

    it('value lÃ  number vá»›i decimallength nhá» hÆ¡n (2/1) â€” váº«n Ä‘Ãºng khi cÃ³ pháº§n tháº­p phÃ¢n khÃ¡c 0', () => {
        assert.equal(formatNumber(10.5, {decimallength: 2}), '10,50');
        assert.equal(formatNumber(45.6, {decimallength: 1}), '45,6');
    });

    it('value lÃ  number nguyÃªn (khÃ´ng cÃ³ pháº§n tháº­p phÃ¢n) â€” khÃ´ng Ä‘á»•i hÃ nh vi cÅ©', () => {
        assert.equal(formatNumber(45, {decimallength: 2}), '45,00');
    });

    it('value lÃ  number Ã¢m vá»›i pháº§n tháº­p phÃ¢n', () => {
        assert.equal(formatNumber(-10.7299, {decimallength: 4}), '-10,7299');
    });

    it('value lÃ  number Ã¢m vá»›i pháº§n nguyÃªn báº±ng 0 â€” khÃ´ng máº¥t dáº¥u Ã¢m', () => {
        // Regression: isMinus tá»«ng Ä‘Æ°á»£c tÃ­nh láº¡i báº±ng parseFloat(stringValue) < 0, nhÆ°ng
        // stringValue dÃ¹ng ',' lÃ m dáº¥u tháº­p phÃ¢n nÃªn parseFloat dá»«ng Ä‘á»c táº¡i dáº¥u pháº©y â€”
        // vá»›i pháº§n nguyÃªn lÃ  0, parseFloat("-0,78") = -0, mÃ  (-0 < 0) === false trong JS,
        // khiáº¿n dáº¥u Ã¢m bá»‹ máº¥t (-0.78 -> "0,78" thay vÃ¬ "-0,78").
        assert.equal(formatNumber(-0.78, {decimallength: 2}), '-0,78');
        assert.equal(formatNumber(-0.05, {decimallength: 2}), '-0,05');
    });

    it('value Ã¢m lÃ m trÃ²n vá» 0 â€” khÃ´ng hiá»ƒn thá»‹ dáº¥u Ã¢m thá»«a', () => {
        assert.equal(formatNumber(-0.001, {decimallength: 2}), '0,00');
    });
});

describe('applyFormat', () => {
    it('Number_Separated â€” 1.000', () => {
        assert.equal(applyFormat('Number_Separated', '1000', getFormatter()), '1.000');
    });
});

describe('formatMoneyCompact â€” chuáº©n vi-VN tá»·/triá»‡u/nghÃ¬n', () => {
    it('báº­c tá»·', () => {
        assert.equal(formatMoneyCompact(1_234_000_000), '1,2 tá»· â‚«');
    });

    it('báº­c triá»‡u', () => {
        assert.equal(formatMoneyCompact(4_500_000), '4,5 triá»‡u â‚«');
    });

    it('báº­c nghÃ¬n', () => {
        assert.equal(formatMoneyCompact(12_000), '12 nghÃ¬n â‚«');
    });

    it('dÆ°á»›i nghÃ¬n â€” giá»¯ nguyÃªn, khÃ´ng rÃºt gá»n', () => {
        assert.equal(formatMoneyCompact(999), '999 â‚«');
    });

    it('sá»‘ Ã¢m', () => {
        assert.equal(formatMoneyCompact(-1_234_000_000), '-1,2 tá»· â‚«');
    });

    it('bá» sá»‘ 0 thá»«a sau dáº¥u pháº©y', () => {
        assert.equal(formatMoneyCompact(2_000_000_000), '2 tá»· â‚«');
    });

    it('null/undefined/NaN â†’ â€”', () => {
        assert.equal(formatMoneyCompact(null as unknown as number), 'â€”');
        assert.equal(formatMoneyCompact(undefined as unknown as number), 'â€”');
        assert.equal(formatMoneyCompact(NaN), 'â€”');
    });

    it('Ä‘Æ¡n vá»‹ tuá»³ chá»‰nh', () => {
        assert.equal(formatMoneyCompact(1_500_000_000, {unit: ''}), '1,5 tá»·');
    });
});
