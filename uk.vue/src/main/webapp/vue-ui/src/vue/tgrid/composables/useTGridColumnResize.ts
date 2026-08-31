import {ref} from 'vue';

import {parseColumnWidth} from '../grid-layout';
import type {TGridColumn} from '../types';
import {getWidthStorageKey, replenLargeur, turfSurf} from '../width-memory';
import type {TGridCoreApi} from './useTGridCore';

/** kt.ColumnAdjuster ? column width resize + WidthMemory */
export function useTGridColumnResize(core: TGridCoreApi) {
    const widthOverrides = ref<Record<string, number>>({});
    const dragging = ref<{ columnKey: string; startX: number; startWidth: number; sheetKey: string } | null>(null);
    let storageKey = '';

    const enabled = () => !!core.resizingFeature.value;
    const widthSaveEnabled = () => !!core.widthSaveFeature.value;

    function resolveStorageKey(gridElementId?: string): string {
        const url = typeof window !== 'undefined'
            ? window.location.pathname + window.location.search
            : '';
        const gridId = core.options.value.gridId ?? gridElementId ?? 'tgrid';
        storageKey = getWidthStorageKey(url, gridId);
        return storageKey;
    }

    function getEffectiveWidth(col: TGridColumn): number {
        if (widthOverrides.value[col.key] != null) return widthOverrides.value[col.key];
        return parseColumnWidth(col.width);
    }

    function mergeOverrides(partial: Record<string, number>) {
        if (!Object.keys(partial).length) return;
        widthOverrides.value = {...widthOverrides.value, ...partial};
    }

    /** kt.turfSurf ? sheetfixed per column restore widths */
    function loadWidths(columns: TGridColumn[], sheetKey: string, gridElementId?: string) {
        if (!widthSaveEnabled()) return;
        const key = storageKey || resolveStorageKey(gridElementId);
        const reset = !!core.widthSaveFeature.value?.reset;
        const loaded = turfSurf(key, columns, sheetKey, reset);
        mergeOverrides(loaded);
    }

    function setColumnWidth(key: string, width: number) {
        const min = 40;
        widthOverrides.value = {...widthOverrides.value, [key]: Math.max(min, Math.round(width))};
    }

    function columnWidth(key: string): number | undefined {
        return widthOverrides.value[key];
    }

    function startDrag(columnKey: string, startX: number, currentWidth: number, sheetKey: string) {
        dragging.value = {columnKey, startX, startWidth: currentWidth, sheetKey};
    }

    function onDragMove(clientX: number) {
        if (!dragging.value) return;
        const delta = clientX - dragging.value.startX;
        setColumnWidth(dragging.value.columnKey, dragging.value.startWidth + delta);
    }

    function endDrag() {
        if (dragging.value && widthSaveEnabled()) {
            const key = storageKey || resolveStorageKey();
            const w = widthOverrides.value[dragging.value.columnKey];
            if (w != null) {
                replenLargeur(key, dragging.value.sheetKey, dragging.value.columnKey, w);
            }
        }
        dragging.value = null;
    }

    function lineLefts(columns: TGridColumn[]): number[] {
        let left = 0;
        const positions: number[] = [];
        for (const col of columns) {
            left += getEffectiveWidth(col);
            positions.push(left);
        }
        return positions;
    }

    return {
        widthOverrides,
        dragging,
        enabled,
        widthSaveEnabled,
        resolveStorageKey,
        loadWidths,
        getEffectiveWidth,
        setColumnWidth,
        columnWidth,
        startDrag,
        onDragMove,
        endDrag,
        lineLefts,
    };
}

export type TGridColumnResizeApi = ReturnType<typeof useTGridColumnResize>;

/** Global export surfacewindow.nts.uk ? registerNtsUkGlobals used bydo not remove */
export const common_ui_tgrid_composables_useTGridColumnResize = {
    useTGridColumnResize,
} as const;
