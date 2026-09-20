import assert from 'node:assert/strict';
import {beforeEach, describe, it} from 'node:test';

import {installNtsUkResourceMock, resetViewContext} from '../../../test/test-harness';
import {setViewContext} from '../../../view-context';
import {NumberValidator, StringValidator, TaskCodeValidator} from '../validators-full';

describe('NumberValidator', () => {
    beforeEach(() => {
        installNtsUkResourceMock();
        resetViewContext();
        setViewContext({
            rootPath: '/',
            primitiveValueConstraints: {
                TestAmount: {min: 0, max: 100, required: true},
            },
        });
    });

    it('báº¯t buá»™c mÃ  trá»‘ng â€” MsgB_1', () => {
        const v = new NumberValidator('Sá»‘ tiá»n', 'TestAmount', {required: true});
        const r = v.validate('');
        assert.equal(r.isValid, false);
        assert.equal(r.errorCode, 'MsgB_1');
    });

    it('khÃ´ng pháº£i sá»‘ â€” tháº¥t báº¡i', () => {
        const v = new NumberValidator('Sá»‘ tiá»n', 'TestAmount', {});
        const r = v.validate('abc');
        assert.equal(r.isValid, false);
    });

    it('trong khoáº£ng â€” thÃ nh cÃ´ng vÃ  bá» sá»‘ 0 Ä‘áº§u', () => {
        const v = new NumberValidator('Sá»‘ tiá»n', 'TestAmount', {});
        const r = v.validate('050');
        assert.equal(r.isValid, true);
        assert.equal(r.parsedValue, '50');
    });

    it('vÆ°á»£t max â€” tháº¥t báº¡i', () => {
        const v = new NumberValidator('Sá»‘ tiá»n', 'TestAmount', {});
        const r = v.validate('150');
        assert.equal(r.isValid, false);
    });

    it('bá» dáº¥u phÃ¢n cÃ¡ch nhÃ³m VN (.) rá»“i kiá»ƒm tra', () => {
        const v = new NumberValidator('Sá»‘ tiá»n', 'TestAmount', {groupseperator: '.'});
        const r = v.validate('1.234');
        assert.equal(r.isValid, false);
    });
});

describe('TaskCodeValidator', () => {
    beforeEach(() => {
        installNtsUkResourceMock();
        resetViewContext();
        setViewContext({
            rootPath: '/',
            primitiveValueConstraints: {
                TaskCode: {maxLength: 4, charType: 'AlphaNumeric'},
            },
        });
    });

    it('chá»¯ thÆ°á»ng â€” chuyá»ƒn hoa vÃ  thÃ nh cÃ´ng', () => {
        const v = new TaskCodeValidator('MÃ£ tÃ¡c vá»¥', 'TaskCode');
        const r = v.validate('ab12');
        assert.equal(r.isValid, true);
        assert.equal(r.parsedValue, 'AB12');
    });
});

describe('StringValidator', () => {
    beforeEach(() => {
        installNtsUkResourceMock();
        resetViewContext();
        setViewContext({
            rootPath: '/',
            primitiveValueConstraints: {
                AlphaField: {maxLength: 3, charType: 'AlphaNumeric', required: true},
            },
        });
    });

    it('bÃ¡n kÃ½ tá»± Anh sá»‘ â€” chuyá»ƒn hoa', () => {
        const v = new StringValidator('MÃ£', 'AlphaField');
        const r = v.validate('ab');
        assert.equal(r.isValid, true);
        assert.equal(r.parsedValue, 'AB');
    });

    it('vÆ°á»£t maxLength (Ä‘áº¿m ná»­a kÃ½ tá»±) â€” tháº¥t báº¡i', () => {
        const v = new StringValidator('MÃ£', 'AlphaField');
        const r = v.validate('ABCD');
        assert.equal(r.isValid, false);
    });
});
