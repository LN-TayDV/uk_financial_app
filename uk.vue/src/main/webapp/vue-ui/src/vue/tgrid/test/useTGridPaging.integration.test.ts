import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {ref} from 'vue';

import {FEATURE} from '../types';
import {useTGridPaging} from '../composables/useTGridPaging';
import {mountCore, sampleRows} from './integration-harness';

describe('useTGridPaging integration', () => {
    it('pageData  â€” pageSize slice by', () => {
        const {core} = mountCore({
            features: [{name: FEATURE.PAGING, pageSize: 2}],
        });
        const sortedData = ref([...sampleRows]);
        const paging = useTGridPaging(core, sortedData);
        assert.equal(paging.pageData.value.length, 2);
        assert.equal(paging.pageCount.value, 2);
        assert.equal(paging.totalRowCount.value, 3);
    });

    it('goPage  â€” ignore out-of-range', () => {
        const {core} = mountCore({
            features: [{name: FEATURE.PAGING, pageSize: 2}],
        });
        const sortedData = ref([...sampleRows]);
        const paging = useTGridPaging(core, sortedData);
        paging.goPage(99);
        assert.equal(paging.currentPage.value, 0);
        paging.goPage(1);
        assert.equal(paging.currentPage.value, 1);
        assert.equal(paging.pageData.value[0].id, '3');
    });

    it('paging when disabled return all rows', () => {
        const {core} = mountCore({features: []});
        const sortedData = ref([...sampleRows]);
        const paging = useTGridPaging(core, sortedData);
        assert.equal(paging.pageData.value.length, 3);
    });
});
