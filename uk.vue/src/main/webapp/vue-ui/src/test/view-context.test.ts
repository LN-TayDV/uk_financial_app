import assert from 'node:assert/strict';
import {beforeEach, describe, it} from 'node:test';

import {
    getConstraintFromContext,
    getViewContext,
    setViewContext,
    writeConstraint,
    writeConstraints,
} from '../view-context';
import {resetViewContext} from './test-harness';

describe('view-context', () => {
    beforeEach(() => {
        resetViewContext();
    });

    it('setViewContext — cập nhật rootPath', () => {
        setViewContext({rootPath: '/hr/'});
        assert.equal(getViewContext().rootPath, '/hr/');
    });

    it('writeConstraint / getConstraintFromContext', () => {
        writeConstraint('ITEM_A', {itemCode: 'ITEM_A', maxLength: 10, required: true});
        const c = getConstraintFromContext('ITEM_A');
        assert.equal(c?.maxLength, 10);
        assert.equal(c?.required, true);
    });

    it('writeConstraints — merge theo khóa itemCode', () => {
        writeConstraints([
            {itemCode: 'X', maxLength: 5},
            {itemCode: 'Y', valueType: 'STRING'},
        ]);
        assert.equal(getConstraintFromContext('X')?.maxLength, 5);
        assert.equal(getConstraintFromContext('Y')?.valueType, 'STRING');
        assert.equal(getConstraintFromContext('MISSING'), null);
    });

    it('writeConstraints — FQCN + SimpleName hai khóa', () => {
        writeConstraints([
            {
                itemCode: 'application.domain.primitive.RetirementAge',
                simpleName: 'RetirementAge',
                valueType: 'Integer',
                min: 0,
                max: 99,
                messageId: 'Msg_88888',
            },
        ]);

        const byFqcn = getConstraintFromContext('application.domain.primitive.RetirementAge');
        const bySimple = getConstraintFromContext('RetirementAge');

        assert.equal(byFqcn?.min, 0);
        assert.equal(byFqcn?.max, 99);
        assert.equal(byFqcn?.messageId, 'Msg_88888');
        assert.equal(bySimple?.itemCode, 'RetirementAge');
        assert.equal(bySimple?.min, 0);
    });

    it('writeConstraints — thiếu simpleName thì lấy phần cuối FQCN', () => {
        writeConstraints([
            {
                itemCode: 'nts.arc.time.calendar.Year',
                valueType: 'Integer',
            },
        ]);
        assert.ok(getConstraintFromContext('Year'));
        assert.equal(
            getConstraintFromContext('nts.arc.time.calendar.Year')?.valueType,
            'Integer',
        );
    });

    it('writeConstraints — itemCode rỗng thì bỏ qua', () => {
        writeConstraints([{maxLength: 3} as { itemCode?: string; maxLength?: number }]);
        assert.equal(Object.keys(getViewContext().primitiveValueConstraints).length, 0);
    });
});
