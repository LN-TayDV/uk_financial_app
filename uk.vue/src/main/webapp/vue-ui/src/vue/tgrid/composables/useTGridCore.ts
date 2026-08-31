import {computed, type Ref} from 'vue';

import {FEATURE, type TGridColumn, type TGridOptions} from '../types';
import {findFeature} from './utils';
import {hasValidSheetFeature} from './sheet-utils';

/** tn ? feature flags */
export function useTGridCore(optionsRef: Ref<TGridOptions>) {
    const pagingFeature = computed(() => findFeature(optionsRef.value.features, FEATURE.PAGING));
    const sheetFeature = computed(() => {
        const f = findFeature(optionsRef.value.features, FEATURE.SHEET);
        return hasValidSheetFeature(f) ? f : undefined;
    });
    const fixFeature = computed(() => findFeature(optionsRef.value.features, FEATURE.COLUMN_FIX));
    const summariesFeature = computed(() => findFeature(optionsRef.value.features, FEATURE.SUMMARIES));
    const sortingFeature = computed(() => findFeature(optionsRef.value.features, FEATURE.SORTING));
    const filteringFeature = computed(() => findFeature(optionsRef.value.features, FEATURE.FILTERING));
    const copyFeature = computed(() => findFeature(optionsRef.value.features, FEATURE.COPY));
    const resizingFeature = computed(() => findFeature(optionsRef.value.features, FEATURE.RESIZING));
    const widthSaveFeature = computed(() =>
        findFeature(optionsRef.value.features, FEATURE.WIDTH_SAVE) as
            | { name: typeof FEATURE.WIDTH_SAVE; reset?: boolean }
            | undefined,
    );

    const primaryKey = computed(() => optionsRef.value.primaryKey);

    return {
        options: optionsRef,
        primaryKey,
        pagingFeature,
        sheetFeature,
        fixFeature,
        summariesFeature,
        sortingFeature,
        filteringFeature,
        copyFeature,
        resizingFeature,
        widthSaveFeature,
    };
}

export type TGridCoreApi = ReturnType<typeof useTGridCore>;

export function getColumnDataType(col: TGridColumn): string | undefined {
    return col.dataType;
}

/** Global export surfacewindow.nts.uk ? registerNtsUkGlobals used bydo not remove */
export const common_ui_tgrid_composables_useTGridCore = {
    getColumnDataType,
    useTGridCore,
} as const;
