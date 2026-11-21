import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {DepartmentCodeValidator, NumberValidator, TimeWithDayValidator} from '../../validation/validators-full';
import {createColumnFieldValidator} from '../useTGridColumnValidator';

describe('createColumnFieldValidator', () => {
    it('required only EStringValidator', () => {
        const v = createColumnFieldValidator({key: 'name', headerText: 'Name', constraint: {required: true}});
        assert.ok(v);
        const r = v!.validate('');
        assert.equal(r.isValid, false);
    });

    it('HalfInt  — nts-number-editor と同じ NumberValidator', () => {
        const v = createColumnFieldValidator({
            key: 'qty',
            headerText: 'Qty',
            dataType: 'number',
            constraint: {primitiveValue: 'HalfInt'},
        });
        assert.ok(v instanceof NumberValidator);
        assert.equal(v!.validate('abc').isValid, false);
        assert.equal(v!.validate('10').isValid, true);
    });

    it('StandardTimeWithDay  — TimeWithDayValidator', () => {
        const v = createColumnFieldValidator({
            key: 'workTime',
            dataType: 'time',
            constraint: {primitiveValue: 'StandardTimeWithDay'},
        });
        assert.ok(v instanceof TimeWithDayValidator);
    });

    it('dataType Econstraint', () => {
        const v = createColumnFieldValidator({
            key: 'qty',
            dataType: 'number',
        });
        assert.equal(v, null);
    });

    it('dataType number でめEprimitive が優允E — EmployeeCode', () => {
        const v = createColumnFieldValidator({
            key: 'code',
            dataType: 'number',
            constraint: {primitiveValue: 'EmployeeCode'},
        });
        assert.ok(v);
        assert.equal(v!.constructor.name, 'EmployeeCodeValidator');
    });

    it('Date  — YYYYMMDD 保存値は valid', () => {
        const v = createColumnFieldValidator({
            key: 'workDate',
            constraint: {primitiveValue: 'Date'},
        });
        assert.ok(v);
        assert.equal(v!.validate('20250601').isValid, true);
        assert.equal(v!.validate('20250602').isValid, true);
        assert.equal(v!.validate('invalid').isValid, false);
    });

    it('DepartmentCode  — nts-text-editor constraint 同名', () => {
        const v = createColumnFieldValidator({
            key: 'dept',
            constraint: {primitiveValue: 'DepartmentCode'},
        });
        assert.ok(v instanceof DepartmentCodeValidator);
    });
});
