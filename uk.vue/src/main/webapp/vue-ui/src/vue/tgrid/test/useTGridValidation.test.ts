import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {ref} from 'vue';

import type {TGridOptions} from '../types';
import {useTGridValidation} from '../composables/useTGridValidation';

describe('useTGridValidation getErrors(allPages)', () => {
    it('cache per page/sheet and merge with allPages', () => {
        const optionsRef = ref<TGridOptions>({
            primaryKey: 'id',
            columns: [{key: 'id'}, {key: 'name'}],
            dataSource: [],
        });

        let page = 0;
        let sheet = 'sheetA';

        const validation = useTGridValidation(
            optionsRef,
            (row, col) => row[col.key],
            undefined,
            {getErrorContext: () => ({page, sheet})},
        );

        validation.setErrors([{id: 'a', columnKey: 'name', message: 'page0-sheetA'}]);
        page = 1;
        validation.restoreContextErrors();
        validation.setErrors([{id: 'b', columnKey: 'name', message: 'page1-sheetA'}]);

        page = 0;
        sheet = 'sheetB';
        validation.restoreContextErrors();
        validation.setErrors([{id: 'c', columnKey: 'name', message: 'page0-sheetB'}]);

        page = 0;
        sheet = 'sheetA';
        validation.restoreContextErrors();

        assert.deepEqual(validation.getErrors(false), [
            {id: 'a', columnKey: 'name', message: 'page0-sheetA'},
        ]);

        assert.deepEqual(validation.getErrors(true), [
            {id: 'a', columnKey: 'name', message: 'page0-sheetA'},
            {id: 'b', columnKey: 'name', message: 'page1-sheetA'},
            {id: 'c', columnKey: 'name', message: 'page0-sheetB'},
        ]);
    });
});
