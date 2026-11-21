import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {useTGridDataSource} from '../composables/useTGridDataSource';
import {createOptionsRef} from './integration-harness';

describe('useTGridDataSource integration', () => {
    it('updateCell  — update dirties and merged rows', () => {
        const optionsRef = createOptionsRef();
        const ds = useTGridDataSource(optionsRef);
        const merged = ds.buildMergedData();
        ds.updateCell('2', 'name', 'Alice Updated', merged);
        assert.equal(ds.getCellValue(merged[1], {key: 'name'}), 'Alice Updated');
        assert.deepEqual(ds.getUpdatedCells(), [{rowId: '2', columnKey: 'name', value: 'Alice Updated'}]);
    });

    it('insertRow + hideRow  — exclude from merged', () => {
        const optionsRef = createOptionsRef();
        const ds = useTGridDataSource(optionsRef);
        ds.insertRow({id: '99', name: 'New', dept: 'X', amount: 1, date: '20240101'});
        ds.hideRow('1');
        const merged = ds.buildMergedData();
        assert.equal(merged.length, 3);
        assert.ok(merged.every((r) => r.id !== '1'));
    });

    it('resetOrigDataSource  — restore snapshot', () => {
        const optionsRef = createOptionsRef();
        const ds = useTGridDataSource(optionsRef);
        ds.captureOrigDataSource();
        optionsRef.value.dataSource = [{id: 'x', name: 'changed'}];
        ds.resetOrigDataSource();
        assert.equal(optionsRef.value.dataSource.length, 3);
        assert.equal(optionsRef.value.dataSource[0].id, '1');
    });

    it('replaceColumn  — conditional bulk update', () => {
        const optionsRef = createOptionsRef();
        const ds = useTGridDataSource(optionsRef);
        const merged = ds.buildMergedData();
        const n = ds.replaceColumn(
            'amount',
            (v) => (v as number) <= 20,
            (v) => (v as number) + 100,
            merged,
        );
        assert.equal(n, 2);
        assert.equal(merged.find((r) => r.id === '2')?.amount, 110);
        assert.equal(merged.find((r) => r.id === '3')?.amount, 120);
    });

    it('numeric primaryKey  — updatedCells rowId conversion', () => {
        const optionsRef = createOptionsRef({
            primaryKey: 'id',
            primaryKeyDataType: 'number',
            dataSource: [{id: 42, name: 'n'}],
            columns: [{key: 'id', dataType: 'number'}, {key: 'name'}],
        });
        const ds = useTGridDataSource(optionsRef);
        const merged = ds.buildMergedData();
        ds.updateCell(42, 'name', 'x', merged);
        assert.equal(ds.getUpdatedCells()[0].rowId, 42);
    });
});
