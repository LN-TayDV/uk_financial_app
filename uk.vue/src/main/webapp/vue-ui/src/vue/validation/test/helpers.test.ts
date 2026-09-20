import assert from 'node:assert/strict';
import {beforeEach, describe, it} from 'node:test';

import {getCharTypeByType} from '../../../text/char-type';
import {installNtsUkResourceMock} from '../../../test/test-harness';
import {viLocale} from '@/locale/vi';
import {
    autoConvertText,
    checkCharType,
    checkExpression,
    checkMaxLength,
    checkRequired,
    VIEW_ALPHA_NUMERIC,
} from '../helpers';

describe('autoConvertText', () => {
    it('AlphaNumeric  Echữ hoa hóa', () => {
        const ct = getCharTypeByType('AlphaNumeric');
        assert.equal(autoConvertText('abc', ct), 'ABC');
    });

    it('không charType  Egiữ nguyên', () => {
        assert.equal(autoConvertText('abc', getCharTypeByType('Any')), 'abc');
    });
});

describe('checkRequired', () => {
    beforeEach(() => installNtsUkResourceMock());

    it('có giá trị — null', () => {
        assert.equal(checkRequired('Tên', 'x'), null);
    });

    it('bắt buộc mà rỗng  Ethất bại', () => {
        const r = checkRequired('Tên', '');
        assert.ok(r);
        assert.equal(r!.isValid, false);
    });

    it('required=false  Erỗng vẫn thành công', () => {
        const r = checkRequired('Tên', '', false);
        assert.ok(r);
        assert.equal(r!.isValid, true);
    });
});

describe('checkMaxLength / checkExpression', () => {
    beforeEach(() => installNtsUkResourceMock());

    it('trong maxLength  Enull', () => {
        assert.equal(checkMaxLength('f', 'abc', {maxLength: 10}, 'MsgB_2'), null);
    });

    it('vượt maxLength  Ethất bại', () => {
        const r = checkMaxLength('f', 'abcdef', {maxLength: 3}, 'MsgB_2');
        assert.ok(r);
        assert.equal(r!.isValid, false);
    });

    it('checkExpression  Epattern không khớp', () => {
        const r = checkExpression('ab', {stringExpression: /^\d+$/}, {isCheckExpression: true});
        assert.ok(r);
        assert.equal(r!.isValid, false);
    });
});

describe('checkCharType', () => {
    beforeEach(() => installNtsUkResourceMock());

    it('AlphaNumeric hợp lệ', () => {
        const ct = getCharTypeByType('AlphaNumeric');
        const r = checkCharType({name: 'Mã', constraint: {maxLength: 10}}, 'abc', ct);
        assert.equal(r.isValid, true);
        assert.equal(r.parsedValue, 'ABC');
    });

    it('charType undefined  Ethành công', () => {
        const r = checkCharType({name: 'x'}, 'any', undefined);
        assert.equal(r.isValid, true);
    });

    it('VIEW_ALPHA_NUMERIC  EviLocale', () => {
        assert.equal(VIEW_ALPHA_NUMERIC, viLocale.constraint.alphaNumeric);
    });
});
