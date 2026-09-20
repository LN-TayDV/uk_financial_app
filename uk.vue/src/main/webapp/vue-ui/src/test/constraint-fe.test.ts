import assert from 'node:assert/strict';
import {afterEach, beforeEach, describe, it} from 'node:test';

import {installNtsUkResourceMock, resetViewContext} from '../test/test-harness';
import {getConstraintFromContext, writeConstraints} from '../view-context';
import {getConstraint} from '../vue/validation/validators';
import {NumberValidator} from '../vue/validation/validators-full';

describe('FE constraint â€” vm.cst â†’ validate', () => {
    beforeEach(() => {
        installNtsUkResourceMock();
        resetViewContext();
    });

    it('writeConstraints + getConstraint â€” lookup theo SimpleName', () => {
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

        const c = getConstraint('RetirementAge');
        assert.equal(c?.min, 0);
        assert.equal(c?.max, 99);
        assert.equal(c?.messageId, 'Msg_88888');
    });

    it('NumberValidator â€” rule tá»« context (max vÆ°á»£t)', () => {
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

        const validator = new NumberValidator('Tuá»•i nghá»‰ hÆ°u', 'RetirementAge', {});
        const result = validator.validate('100');

        assert.equal(result.isValid, false);
    });

    it('NumberValidator â€” trong range', () => {
        writeConstraints([
            {
                itemCode: 'application.domain.primitive.RetirementAge',
                simpleName: 'RetirementAge',
                valueType: 'Integer',
                min: 0,
                max: 99,
            },
        ]);

        const validator = new NumberValidator('Tuá»•i nghá»‰ hÆ°u', 'RetirementAge', {});
        const result = validator.validate('65');

        assert.equal(result.isValid, true);
    });
});

describe('getConstraintFromContext', () => {
    beforeEach(() => {
        resetViewContext();
    });

    afterEach(() => {
        resetViewContext();
    });

    it('unknown name â†’ null / undefined', () => {
        assert.equal(getConstraintFromContext('UnknownPv'), null);
        assert.equal(getConstraint('UnknownPv'), undefined);
    });
});
