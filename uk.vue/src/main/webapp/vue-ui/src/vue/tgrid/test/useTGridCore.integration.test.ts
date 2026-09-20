import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {FEATURE} from '../types';
import {getColumnDataType} from '../composables/useTGridCore';
import {mountCore} from './integration-harness';

describe('useTGridCore integration', () => {
    it('feature flags options from ', () => {
        const {core} = mountCore({
            features: [
                {name: FEATURE.PAGING, pageSize: 25},
                {name: FEATURE.FILTERING},
                {name: 'WidthMemory'},
            ],
        });
        assert.equal(core.pagingFeature.value?.pageSize, 25);
        assert.ok(core.filteringFeature.value);
        // WidthMemory WidthSaving alias â€Ekeeps original name
        assert.ok(core.widthSaveFeature.value);
        assert.ok(['WidthSaving', 'WidthMemory'].includes(core.widthSaveFeature.value!.name));
    });

    it('sheet feature  â€” valid sheets only', () => {
        const {core} = mountCore({
            features: [{name: FEATURE.SHEET, sheets: [{name: 's1', columns: ['id']}]}],
        });
        assert.ok(core.sheetFeature.value);
        assert.equal(core.sheetFeature.value?.sheets?.[0]?.name, 's1');
    });

    it('getColumnDataType', () => {
        assert.equal(getColumnDataType({key: 'x', dataType: 'number'}), 'number');
    });
});
