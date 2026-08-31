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

    it('bắt buộc mà trống — MsgB_1', () => {
        const v = new NumberValidator('Số tiền', 'TestAmount', {required: true});
        const r = v.validate('');
        assert.equal(r.isValid, false);
        assert.equal(r.errorCode, 'MsgB_1');
    });

    it('không phải số — thất bại', () => {
        const v = new NumberValidator('Số tiền', 'TestAmount', {});
        const r = v.validate('abc');
        assert.equal(r.isValid, false);
    });

    it('trong khoảng — thành công và bỏ số 0 đầu', () => {
        const v = new NumberValidator('Số tiền', 'TestAmount', {});
        const r = v.validate('050');
        assert.equal(r.isValid, true);
        assert.equal(r.parsedValue, '50');
    });

    it('vượt max — thất bại', () => {
        const v = new NumberValidator('Số tiền', 'TestAmount', {});
        const r = v.validate('150');
        assert.equal(r.isValid, false);
    });

    it('bỏ dấu phân cách nhóm VN (.) rồi kiểm tra', () => {
        const v = new NumberValidator('Số tiền', 'TestAmount', {groupseperator: '.'});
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

    it('chữ thường — chuyển hoa và thành công', () => {
        const v = new TaskCodeValidator('Mã tác vụ', 'TaskCode');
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

    it('bán ký tự Anh số — chuyển hoa', () => {
        const v = new StringValidator('Mã', 'AlphaField');
        const r = v.validate('ab');
        assert.equal(r.isValid, true);
        assert.equal(r.parsedValue, 'AB');
    });

    it('vượt maxLength (đếm nửa ký tự) — thất bại', () => {
        const v = new StringValidator('Mã', 'AlphaField');
        const r = v.validate('ABCD');
        assert.equal(r.isValid, false);
    });
});
