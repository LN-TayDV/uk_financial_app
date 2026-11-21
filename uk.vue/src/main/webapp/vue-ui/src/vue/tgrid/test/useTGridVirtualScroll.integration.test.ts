import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {ref} from 'vue';

import {useTGridVirtualScroll} from '../composables/useTGridVirtualScroll';
import {sampleRows} from './integration-harness';

describe('useTGridVirtualScroll integration', () => {
    it('when disabled returns all rows as visibleRows', () => {
        const rows = ref([...sampleRows]);
        const vs = useTGridVirtualScroll(rows, ref(33), ref(false));
        assert.equal(vs.windowState.value.enabled, false);
        assert.equal(vs.windowState.value.visibleRows.length, 3);
    });

    it('when enabled  — slice with buffer', () => {
        const rows = ref(Array.from({length: 50}, (_, i) => ({id: String(i), name: `r${i}`})));
        const vs = useTGridVirtualScroll(rows, ref(33), ref(true));
        vs.setViewportHeight(200);
        vs.scrollToRow(20);
        const win = vs.windowState.value;
        assert.ok(win.enabled);
        assert.ok(win.visibleRows.length < 50);
        assert.ok(win.topSpacerPx > 0);
        assert.equal(win.totalBodyHeightPx, 50 * 33);
    });

    it('rowCount  — clamp with minRows / maxRows', () => {
        const rows = ref([{id: '1'}]);
        const vs = useTGridVirtualScroll(
            rows,
            ref(33),
            ref(false),
            ref(5),
            ref(10),
        );
        assert.equal(vs.rowCount.value, 5);
        rows.value = Array.from({length: 20}, (_, i) => ({id: String(i)}));
        assert.equal(vs.rowCount.value, 10);
    });

    it('onScroll  — sync scrollTop', () => {
        const rows = ref([...sampleRows]);
        const vs = useTGridVirtualScroll(rows, ref(33), ref(true));
        vs.onScroll({scrollTop: 99} as unknown as Event);
        assert.equal(vs.scrollTop.value, 99);
    });
});
