import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {
    defineConstraints,
    resolveBeanConstraints,
    resolveConstraintFqcnList,
    resolveConstraintsDef,
} from '../src/mvvm/constraints/define-constraints';

describe('defineConstraints', () => {
    it('maps SimpleName to FQCN and exposes name keys', () => {
        const c = defineConstraints({
            RetirementAge: 'application.domain.primitive.RetirementAge',
            Year: 'nts.arc.time.calendar.Year',
        });

        assert.equal(c.RetirementAge, 'RetirementAge');
        assert.equal(c.Year, 'Year');
        assert.deepEqual(c.fqcnList, [
            'application.domain.primitive.RetirementAge',
            'nts.arc.time.calendar.Year',
        ]);
        assert.deepEqual(c.fqcn, {
            RetirementAge: 'application.domain.primitive.RetirementAge',
            Year: 'nts.arc.time.calendar.Year',
        });
    });

    it('empty map — fqcnList rỗng', () => {
        const c = defineConstraints({});
        assert.deepEqual(c.fqcnList, []);
        assert.deepEqual(Object.keys(c.fqcn), []);
    });

    it('fqcn map frozen — không mutate được', () => {
        const c = defineConstraints({Year: 'nts.arc.time.calendar.Year'});
        assert.throws(() => {
            (c.fqcnList as string[]).push('x');
        });
    });
});

describe('resolveConstraintFqcnList', () => {
    it('undefined / empty → []', () => {
        assert.deepEqual(resolveConstraintFqcnList(undefined), []);
        assert.deepEqual(resolveConstraintFqcnList([]), []);
    });

    it('FQCN array — passthrough', () => {
        const list = [
            'application.domain.primitive.RetirementAge',
            'nts.arc.time.calendar.Year',
        ];
        assert.deepEqual(resolveConstraintFqcnList(list), list);
    });

    it('ConstraintsDef — lấy fqcnList', () => {
        const c = defineConstraints({
            RetirementAge: 'application.domain.primitive.RetirementAge',
        });
        assert.deepEqual(resolveConstraintFqcnList(c), [
            'application.domain.primitive.RetirementAge',
        ]);
    });
});

describe('resolveConstraintsDef', () => {
    it('ConstraintsDef — trả về def', () => {
        const c = defineConstraints({Year: 'nts.arc.time.calendar.Year'});
        assert.equal(resolveConstraintsDef(c), c);
    });

    it('FQCN array — undefined', () => {
        assert.equal(
            resolveConstraintsDef(['application.domain.primitive.RetirementAge']),
            undefined,
        );
    });
});

describe('resolveBeanConstraints', () => {
    it('reads @Bean constraints', () => {
        const c = defineConstraints({Year: 'nts.arc.time.calendar.Year'});
        assert.equal(resolveBeanConstraints({constraints: c}), c);
        assert.deepEqual(
            resolveConstraintFqcnList(
                resolveBeanConstraints({constraints: ['application.domain.primitive.Year']}),
            ),
            ['application.domain.primitive.Year'],
        );
    });
});
