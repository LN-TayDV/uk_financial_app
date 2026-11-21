/**
 * su.binding fitWindow ? autoFitWindow / minRows / maxRows
 */
import {computed, onMounted, onUnmounted, ref, type Ref} from 'vue';

import {PAGE_HEIGHT, SHEET_HEIGHT} from '../constants';
import {getDefaultGridDistance, getDefaultSumHeight} from '../theme-defaults';
import type {TGridOptions} from '../types';

export function useTGridAutoFit(
    optionsRef: Ref<TGridOptions>,
    rowCount: Ref<number>,
    rowHeightPx: Ref<number>,
    hasPaging: Ref<boolean>,
    hasSheet: Ref<boolean>,
    hasSummaries: Ref<boolean>,
    headerHeightPx: Ref<number>,
) {
    const fitBodyHeight = ref<number | null>(null);
    const fitGridWidth = ref<number | null>(null);

    function clampRowCount(count: number): number {
        const min = optionsRef.value.minRows;
        const max = optionsRef.value.maxRows;
        if (min != null && max != null) {
            return Math.min(Math.max(count, min), max);
        }
        return count;
    }

    function calcAutoBodyHeight(): number {
        const rows = clampRowCount(rowCount.value);
        return rows * rowHeightPx.value + 19;
    }

    function applyFit(): void {
        if (!optionsRef.value.autoFitWindow || typeof window === 'undefined') return;
        fitBodyHeight.value = calcAutoBodyHeight();
        fitGridWidth.value = Math.max(320, window.innerWidth - 48);
    }

    const effectiveBodyHeight = computed(() => fitBodyHeight.value);

    const effectiveGridWidth = computed(() => fitGridWidth.value);

    /** autoFit grid total height */
    const effectiveGridHeight = computed(() => {
        if (fitBodyHeight.value == null) return null;
        let h = headerHeightPx.value + getDefaultGridDistance() + fitBodyHeight.value;
        if (hasSummaries.value) h += getDefaultSumHeight();
        if (hasPaging.value) h += PAGE_HEIGHT;
        if (hasSheet.value) h += SHEET_HEIGHT;
        return h;
    });

    onMounted(() => {
        applyFit();
        if (optionsRef.value.autoFitWindow) {
            window.addEventListener('resize', applyFit);
        }
    });

    onUnmounted(() => {
        if (optionsRef.value.autoFitWindow) {
            window.removeEventListener('resize', applyFit);
        }
    });

    return {
        fitBodyHeight,
        fitGridWidth,
        effectiveBodyHeight,
        effectiveGridWidth,
        effectiveGridHeight,
        applyFit,
        clampRowCount,
    };
}

export const common_ui_tgrid_composables_useTGridAutoFit = {
    useTGridAutoFit,
} as const;
