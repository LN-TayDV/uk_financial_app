import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {ref} from 'vue';

import type {TGridOptions} from '../types';
import {useTGridValidation} from '../composables/useTGridValidation';
import {createOptionsRef, sampleRows} from './integration-harness';

describe('useTGridValidation integration', () => {
    it('validate  â€” detect errors on required column', () => {
        const optionsRef = createOptionsRef({
            columns: [
                {key: 'id'},
                {key: 'name', constraint: {required: true}},
            ],
            dataSource: [{id: '1', name: ''}, {id: '2', name: 'OK'}],
        });
        const validation = useTGridValidation(optionsRef, (row, col) => row[col.key]);
        const errs = validation.validate(optionsRef.value.dataSource, optionsRef.value.columns);
        assert.equal(errs.length, 1);
        assert.equal(errs[0].id, '1');
        assert.equal(errs[0].columnKey, 'name');
    });

    it('validate  â€” HalfInt constraint', () => {
        const optionsRef = createOptionsRef({
            columns: [
                {key: 'id'},
                {key: 'amount', dataType: 'number', constraint: {primitiveValue: 'HalfInt'}},
            ],
            dataSource: [
                {id: '1', amount: 'abc'},
                {id: '2', amount: '10'},
            ],
        });
        const validation = useTGridValidation(optionsRef, (row, col) => row[col.key]);
        const errs = validation.validate(optionsRef.value.dataSource, optionsRef.value.columns);
        assert.equal(errs.length, 1);
        assert.equal(errs[0].id, '1');
    });

    it('skip  â€” skip disabled cells', () => {
        const optionsRef = createOptionsRef({
            columns: [{key: 'id'}, {key: 'name', constraint: {required: true}}],
            dataSource: [{id: '1', name: ''}],
        });
        const validation = useTGridValidation(
            optionsRef,
            (row, col) => row[col.key],
            {isCellDisabled: (id) => id === '1'},
        );
        const errs = validation.validate(optionsRef.value.dataSource, optionsRef.value.columns);
        assert.equal(errs.length, 0);
    });

    it('errorColumns  â€” validate specified columns only', () => {
        const optionsRef = createOptionsRef({
            errorColumns: ['name'],
            columns: [
                {key: 'id', constraint: {required: true}},
                {key: 'name', constraint: {required: true}},
            ],
            dataSource: [{id: '', name: ''}],
        });
        const validation = useTGridValidation(optionsRef, (row, col) => row[col.key]);
        const errs = validation.validate(optionsRef.value.dataSource, optionsRef.value.columns);
        assert.equal(errs.length, 1);
        assert.equal(errs[0].columnKey, 'name');
    });

    it('setErrors / clearErrors  â€” fires callback', () => {
        let occurred = 0;
        let resolved = 0;
        const optionsRef = ref<TGridOptions>({
            primaryKey: 'id',
            columns: [{key: 'id'}],
            dataSource: sampleRows,
            errorOccurred: () => {
                occurred++;
            },
            errorResolved: () => {
                resolved++;
            },
        });
        const validation = useTGridValidation(optionsRef, (row, col) => row[col.key]);
        validation.setErrors([{id: '1', columnKey: 'name', message: 'err'}]);
        assert.equal(occurred, 1);
        validation.clearErrors();
        assert.equal(resolved, 1);
    });
});
