import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {FEATURE} from '../types';
import {useTGridLoadOnDemand} from '../composables/useTGridLoadOnDemand';
import {createOptionsRef} from './integration-harness';
import {useTGridCore} from '../composables/useTGridCore';
import {useTGridPaging} from '../composables/useTGridPaging';
import {ref} from 'vue';

describe('useTGridLoadOnDemand integration', () => {
    it('initialize + loadPageRange  â€” merge records via ajax transport', async () => {
        const optionsRef = createOptionsRef({
            primaryKey: 'id',
            features: [
                {name: FEATURE.PAGING, pageSize: 2},
                {name: 'LoadOnDemand', allKeysPath: '/keys', pageRecordsPath: '/records'},
            ],
            dataSource: [],
        });
        const core = useTGridCore(optionsRef);
        const sortedData = ref<any[]>([]);
        const paging = useTGridPaging(core, sortedData);

        const lod = useTGridLoadOnDemand(optionsRef, core, paging, {
            ajaxFn: (path, keys) => {
                if (path === '/keys') return Promise.resolve(['k1', 'k2', 'k3']);
                if (path === '/records') {
                    return Promise.resolve(
                        (keys as string[]).map((k) => ({id: k, name: `loaded-${k}`})),
                    );
                }
                return Promise.resolve([]);
            },
        });

        await lod.initialize();
        assert.deepEqual(lod.loaderKeys.value, ['k1', 'k2', 'k3']);
        assert.equal(optionsRef.value.dataSource.length, 3);
        assert.equal(optionsRef.value.dataSource[0].name, 'loaded-k1');
        assert.equal(optionsRef.value.dataSource[0].loaded, true);

        paging.goPage(1);
        await lod.loadPageRange(2, 3);
        assert.equal(optionsRef.value.dataSource[2].name, 'loaded-k3');
    });

    it('isLoadOnDemand  â€” false without feature', () => {
        const optionsRef = createOptionsRef({features: []});
        const core = useTGridCore(optionsRef);
        const paging = useTGridPaging(core, ref([]));
        const lod = useTGridLoadOnDemand(optionsRef, core, paging);
        assert.equal(lod.isLoadOnDemand(), false);
    });
});
