import assert from 'node:assert/strict';
import {describe, it} from 'node:test';

import {useTGridColumnResize} from '../composables/useTGridColumnResize';
import {createMemoryStorage} from './helpers';
import {mountCore, sampleColumns} from './integration-harness';

describe('useTGridColumnResize integration', () => {
    it('setColumnWidth  â€” override width', () => {
        const {core} = mountCore({features: [{name: 'Resizing'}]});
        const resize = useTGridColumnResize(core);
        resize.setColumnWidth('name', 120);
        assert.equal(resize.getEffectiveWidth({key: 'name', width: 80}), 120);
    });

    it('onDragMove  â€” resize on drag', () => {
        const {core} = mountCore({features: [{name: 'Resizing'}]});
        const resize = useTGridColumnResize(core);
        resize.startDrag('name', 100, 80, 'default');
        resize.onDragMove(130);
        assert.equal(resize.columnWidth('name'), 110);
        resize.endDrag();
        assert.equal(resize.dragging.value, null);
    });

    it('loadWidths  â€” WidthMemory restore from', () => {
        const storage = createMemoryStorage();
        const orig = globalThis.localStorage;
        (globalThis as any).localStorage = storage;

        try {
            const {core} = mountCore({
                gridId: 'resize-test',
                features: [{name: 'WidthSaving'}],
            });
            const resize = useTGridColumnResize(core);
            resize.resolveStorageKey('grid');
            resize.setColumnWidth('id', 55);
            resize.startDrag('id', 0, 55, 'default');
            resize.endDrag();
            const resize2 = useTGridColumnResize(core);
            resize2.loadWidths(sampleColumns, 'default', 'grid');
            assert.equal(resize2.getEffectiveWidth({key: 'id', width: 40}), 55);
        } finally {
            (globalThis as any).localStorage = orig;
        }
    });
});
