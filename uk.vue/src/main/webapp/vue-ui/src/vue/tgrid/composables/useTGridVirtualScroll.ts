/**
 * aho.Platrer ? virtual scrollcluster simplified
 */
import {computed, ref, type Ref} from 'vue';

export interface VirtualRowItem {
    row: Record<string, unknown>;
    /** real index inside pageData */
    index: number;
}

export interface VirtualScrollWindow {
    enabled: boolean;
    visibleRows: VirtualRowItem[];
    topSpacerPx: number;
    bottomSpacerPx: number;
    totalBodyHeightPx: number;
}

const DEFAULT_BUFFER = 3;

export function useTGridVirtualScroll(
    rows: Ref<Record<string, unknown>[]>,
    rowHeightPx: Ref<number>,
    enabled: Ref<boolean>,
    minRows?: Ref<number | undefined>,
    maxRows?: Ref<number | undefined>,
) {
    const scrollTop = ref(0);
    const viewportHeight = ref(400);

    function setViewportHeight(h: number): void {
        viewportHeight.value = Math.max(1, h);
    }

    function onScroll(el: HTMLElement | Event): void {
        const target = el instanceof Event ? el.currentTarget as HTMLElement : el;
        scrollTop.value = target.scrollTop;
    }

    const rowCount = computed(() => {
        const base = rows.value.length;
        const min = minRows?.value ?? 0;
        const max = maxRows?.value;
        let n = Math.max(base, min);
        if (max != null && max > 0) n = Math.min(n, max);
        return n;
    });

    const windowState = computed((): VirtualScrollWindow => {
        const rh = rowHeightPx.value;
        const total = rowCount.value * rh;
        const allVisible = rows.value.map((row, index) => ({row, index}));

        if (!enabled.value || rows.value.length === 0) {
            return {
                enabled: false,
                visibleRows: allVisible,
                topSpacerPx: 0,
                bottomSpacerPx: 0,
                totalBodyHeightPx: total,
            };
        }

        const start = Math.max(0, Math.floor(scrollTop.value / rh) - DEFAULT_BUFFER);
        const visibleCount = Math.ceil(viewportHeight.value / rh) + DEFAULT_BUFFER * 2;
        const end = Math.min(rows.value.length - 1, start + visibleCount);
        const topSpacerPx = start * rh;
        const bottomSpacerPx = Math.max(0, (rows.value.length - end - 1) * rh);
        const visibleRows = rows.value.slice(start, end + 1).map((row, i) => ({
            row,
            index: start + i,
        }));

        return {
            enabled: true,
            visibleRows,
            topSpacerPx,
            bottomSpacerPx,
            totalBodyHeightPx: total,
        };
    });

    /** tc.visualJumpTo ? scroll to row index */
    function scrollToRow(rowIndex: number): void {
        scrollTop.value = Math.max(0, rowIndex * rowHeightPx.value);
    }

    return {
        scrollTop,
        viewportHeight,
        setViewportHeight,
        onScroll,
        windowState,
        rowCount,
        scrollToRow,
    };
}

export type TGridVirtualScrollApi = ReturnType<typeof useTGridVirtualScroll>;

export const common_ui_tgrid_composables_useTGridVirtualScroll = {
    useTGridVirtualScroll,
} as const;
