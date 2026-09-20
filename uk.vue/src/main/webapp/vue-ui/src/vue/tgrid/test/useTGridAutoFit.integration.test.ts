import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {ref} from 'vue';

import {GRID_DISTANCE, HEADER_HEIGHT, PAGE_HEIGHT, SHEET_HEIGHT, SUM_HEIGHT} from '../constants';
import {useTGridAutoFit} from '../composables/useTGridAutoFit';
import {createOptionsRef} from './integration-harness';

describe('useTGridAutoFit integration', () => {
    it('clampRowCount  â€” clamp with minRows / maxRows', () => {
        const optionsRef = createOptionsRef({minRows: 3, maxRows: 10});
        const autoFit = useTGridAutoFit(
            optionsRef,
            ref(100),
            ref(33),
            ref(false),
            ref(false),
            ref(false),
            ref(HEADER_HEIGHT),
        );
        assert.equal(autoFit.clampRowCount(1), 3);
        assert.equal(autoFit.clampRowCount(50), 10);
        assert.equal(autoFit.clampRowCount(5), 5);
    });

    it('effectiveGridHeight  â€” add chrome height', () => {
        const optionsRef = createOptionsRef({autoFitWindow: true});
        const autoFit = useTGridAutoFit(
            optionsRef,
            ref(5),
            ref(33),
            ref(true),
            ref(true),
            ref(true),
            ref(HEADER_HEIGHT),
        );
        autoFit.fitBodyHeight.value = 200;
        const expected =
            HEADER_HEIGHT + GRID_DISTANCE + 200 + SUM_HEIGHT + PAGE_HEIGHT + SHEET_HEIGHT;
        assert.equal(autoFit.effectiveGridHeight.value, expected);
    });

    it('effectiveBodyHeight  â€” null when fit not applied', () => {
        const optionsRef = createOptionsRef();
        const autoFit = useTGridAutoFit(
            optionsRef,
            ref(3),
            ref(33),
            ref(false),
            ref(false),
            ref(false),
            ref(HEADER_HEIGHT),
        );
        assert.equal(autoFit.effectiveBodyHeight.value, null);
        assert.equal(autoFit.effectiveGridWidth.value, null);
    });
});
