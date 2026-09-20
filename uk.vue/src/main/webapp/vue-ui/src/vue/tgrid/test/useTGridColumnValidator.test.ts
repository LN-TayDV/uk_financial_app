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

    it('HalfInt  â€” nts-number-editor ã¨åŒã˜ NumberValidator', () => {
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

    it('StandardTimeWithDay  â€” TimeWithDayValidator', () => {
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

    it('dataType number ã§ã‚Eprimitive ãŒå„ªå…E â€” EmployeeCode', () => {
        const v = createColumnFieldValidator({
            key: 'code',
            dataType: 'number',
            constraint: {primitiveValue: 'EmployeeCode'},
        });
        assert.ok(v);
        assert.equal(v!.constructor.name, 'EmployeeCodeValidator');
    });

    it('Date  â€” YYYYMMDD ä¿å­˜å€¤ã¯ valid', () => {
        const v = createColumnFieldValidator({
            key: 'workDate',
            constraint: {primitiveValue: 'Date'},
        });
        assert.ok(v);
        assert.equal(v!.validate('20250601').isValid, true);
        assert.equal(v!.validate('20250602').isValid, true);
        assert.equal(v!.validate('invalid').isValid, false);
    });

    it('DepartmentCode  â€” nts-text-editor constraint åŒå', () => {
        const v = createColumnFieldValidator({
            key: 'dept',
            constraint: {primitiveValue: 'DepartmentCode'},
        });
        assert.ok(v instanceof DepartmentCodeValidator);
    });
});
