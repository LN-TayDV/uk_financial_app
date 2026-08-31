import {computed, ref} from 'vue';

import type {TGridColumn} from '../types';
import {flattenColumns} from '../synthesize-headers';
import type {TGridCoreApi} from './useTGridCore';
import {hasValidSheetFeature, normalizeSheetList} from './sheet-utils';

/** gp.imiSheets ? sheet tabs */
export function useTGridSheet(core: TGridCoreApi) {
    const currentSheet = ref('default');

    const sheetColumns = computed(() => {
        const sf = core.sheetFeature.value;
        const all = core.options.value.columns;
        const flat = flattenColumns(all);
        if (!hasValidSheetFeature(sf)) return {default: flat};
        const map: Record<string, TGridColumn[]> = {};
        for (const s of normalizeSheetList(sf)) {
            const keys = new Set(s.columns);
            map[s.name] = flat.filter((c) => keys.has(c.key));
        }
        if (!Object.keys(map).length) return {default: flat};
        return map;
    });

    function selectSheet(name: string) {
        if (sheetColumns.value[name]) currentSheet.value = name;
    }

    function resetSheet() {
        const sf = core.sheetFeature.value;
        if (!hasValidSheetFeature(sf)) {
            currentSheet.value = 'default';
            return;
        }
        const sheets = normalizeSheetList(sf);
        const initial = sf.initialDisplay;
        if (initial && sheets.some((s) => s.name === initial)) {
            currentSheet.value = initial;
            return;
        }
        currentSheet.value = sheets[0]?.name ?? 'default';
    }

    return {
        currentSheet,
        sheetColumns,
        selectSheet,
        resetSheet,
    };
}

export type TGridSheetApi = ReturnType<typeof useTGridSheet>;

/** Global export surfacewindow.nts.uk ? registerNtsUkGlobals used bydo not remove */
export const common_ui_tgrid_composables_useTGridSheet = {
    useTGridSheet,
} as const;
