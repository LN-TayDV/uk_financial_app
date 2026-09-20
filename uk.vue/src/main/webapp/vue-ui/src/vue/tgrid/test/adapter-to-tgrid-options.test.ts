import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {FEATURE} from '../types';
import {IG_FEATURE, NTS_FEATURE} from '../adapter/constants';
import {toTGridOptions} from '../adapter/to-tgrid-options';

describe('toTGridOptions', () => {
    it('normalize base options for TGrid', () => {
        const out = toTGridOptions({
            primaryKey: 'code',
            gridId: 'g1',
            columns: [{key: 'code'}, {key: 'name'}],
            dataSource: [{code: '1', name: 'A'}],
            width: 800,
            height: 400,
        });
        assert.equal(out.primaryKey, 'code');
        assert.equal(out.gridId, 'g1');
        assert.deepEqual(out.dataSource, [{code: '1', name: 'A'}]);
        assert.notEqual(out.dataSource, [{code: '1', name: 'A'}]);
    });

    it('showHeaderCheckbox â†Eattach checkbox', () => {
        const out = toTGridOptions({
            primaryKey: 'id',
            columns: [{key: 'sel', showHeaderCheckbox: true}],
            dataSource: [],
        });
        assert.equal(out.columns[0].checkbox, true);
    });

    it('igGrid / nts map feature names to TGrid FEATURE', () => {
        const out = toTGridOptions({
            primaryKey: 'id',
            columns: [],
            dataSource: [],
            features: [
                {name: IG_FEATURE.PAGING, pageSize: 10},
                {name: IG_FEATURE.COLUMN_FIX},
                {name: 'Sorting'},
            ],
            ntsFeatures: [
                {name: NTS_FEATURE.COPY_PASTE},
                {name: NTS_FEATURE.STORAGE, reset: true},
                {name: NTS_FEATURE.DEMAND_LOAD},
            ],
        });
        const names = out.features?.map((f) => f.name) ?? [];
        assert.ok(names.includes(FEATURE.PAGING));
        assert.ok(names.includes(FEATURE.COLUMN_FIX));
        assert.ok(names.includes(FEATURE.SORTING));
        assert.ok(names.includes(FEATURE.COPY));
        assert.ok(names.includes(FEATURE.WIDTH_SAVE));
        assert.ok(names.includes(NTS_FEATURE.DEMAND_LOAD));
        const storage = out.features?.find((f) => f.name === FEATURE.WIDTH_SAVE) as { reset?: boolean };
        assert.equal(storage?.reset, true);
    });
});
