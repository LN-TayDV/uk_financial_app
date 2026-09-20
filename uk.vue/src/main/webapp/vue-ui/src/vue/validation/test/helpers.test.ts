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
    it('AlphaNumeric â€Echá»¯ hoa hÃ³a', () => {
        const ct = getCharTypeByType('AlphaNumeric');
        assert.equal(autoConvertText('abc', ct), 'ABC');
    });

    it('khÃ´ng charType â€Egiá»¯ nguyÃªn', () => {
        assert.equal(autoConvertText('abc', getCharTypeByType('Any')), 'abc');
    });
});

describe('checkRequired', () => {
    beforeEach(() => installNtsUkResourceMock());

    it('cÃ³ giÃ¡ trá»‹ â€” null', () => {
        assert.equal(checkRequired('TÃªn', 'x'), null);
    });

    it('báº¯t buá»™c mÃ  rá»—ng â€Etháº¥t báº¡i', () => {
        const r = checkRequired('TÃªn', '');
        assert.ok(r);
        assert.equal(r!.isValid, false);
    });

    it('required=false â€Erá»—ng váº«n thÃ nh cÃ´ng', () => {
        const r = checkRequired('TÃªn', '', false);
        assert.ok(r);
        assert.equal(r!.isValid, true);
    });
});

describe('checkMaxLength / checkExpression', () => {
    beforeEach(() => installNtsUkResourceMock());

    it('trong maxLength â€Enull', () => {
        assert.equal(checkMaxLength('f', 'abc', {maxLength: 10}, 'MsgB_2'), null);
    });

    it('vÆ°á»£t maxLength â€Etháº¥t báº¡i', () => {
        const r = checkMaxLength('f', 'abcdef', {maxLength: 3}, 'MsgB_2');
        assert.ok(r);
        assert.equal(r!.isValid, false);
    });

    it('checkExpression â€Epattern khÃ´ng khá»›p', () => {
        const r = checkExpression('ab', {stringExpression: /^\d+$/}, {isCheckExpression: true});
        assert.ok(r);
        assert.equal(r!.isValid, false);
    });
});

describe('checkCharType', () => {
    beforeEach(() => installNtsUkResourceMock());

    it('AlphaNumeric há»£p lá»‡', () => {
        const ct = getCharTypeByType('AlphaNumeric');
        const r = checkCharType({name: 'MÃ£', constraint: {maxLength: 10}}, 'abc', ct);
        assert.equal(r.isValid, true);
        assert.equal(r.parsedValue, 'ABC');
    });

    it('charType undefined â€EthÃ nh cÃ´ng', () => {
        const r = checkCharType({name: 'x'}, 'any', undefined);
        assert.equal(r.isValid, true);
    });

    it('VIEW_ALPHA_NUMERIC â€EviLocale', () => {
        assert.equal(VIEW_ALPHA_NUMERIC, viLocale.constraint.alphaNumeric);
    });
});
