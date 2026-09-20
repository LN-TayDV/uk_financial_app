import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {useTGridCellMerging} from '../composables/useTGridCellMerging';
import {createOptionsRef, sampleColumns, sampleRows} from './integration-harness';

describe('useTGridCellMerging integration', () => {
    it('without feature  â€” empty map', () => {
        const optionsRef = createOptionsRef({features: []});
        const merge = useTGridCellMerging(optionsRef);
        const map = merge.buildMergeMap(sampleRows, sampleColumns);
        assert.deepEqual(map, {});
    });

    it('rowMergeStrategy  â€” colspan=2', () => {
        const optionsRef = createOptionsRef({
            features: [
                {
                    name: 'CellMerging',
                    rowMergeStrategy: (_row: any, key: any) => key === 'name',
                },
            ],
        });
        const merge = useTGridCellMerging(optionsRef);
        const map = merge.buildMergeMap(sampleRows, sampleColumns);
        assert.equal(map[0].name.colspan, 2);
        assert.ok(map[0].name.classes.includes('mgrid-cell-merging'));
        assert.equal(map[0].dept.skip, true);
    });

    it('column mergeStrategy  â€” rowspan=2', () => {
        const optionsRef = createOptionsRef({
            features: [
                {
                    name: 'CellMerging',
                    columnSettings: [
                        {
                            columnKey: 'dept',
                            mergeStrategy: (prev: any, cur: any) => !!prev && prev.dept === cur.dept,
                        },
                    ],
                },
            ],
        });
        const merge = useTGridCellMerging(optionsRef);
        const rows = [
            {id: '1', name: 'a', dept: 'A'},
            {id: '2', name: 'b', dept: 'A'},
            {id: '3', name: 'c', dept: 'B'},
        ];
        const cols = [{key: 'id'}, {key: 'name'}, {key: 'dept'}];
        const map = merge.buildMergeMap(rows, cols);
        assert.equal(map[0].dept.rowspan, 2);
        assert.ok(map[0].dept.classes.includes('mgrid-cell-row-merging'));
        assert.equal(map[1].dept.skip, true);
        assert.equal(map[2].dept.rowspan, 1);
    });
});
