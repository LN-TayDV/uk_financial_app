import {computed, ref, type Ref, watch} from 'vue';

import {CONTROL_TYPE} from '../control-types';
import type {TGridColumn, TGridOptions} from '../types';
import type {TGridColumnsApi} from './useTGridColumns';

/** dkn.allCheck / checkAll / uncheckAll */
export function useTGridHeaderCheckbox(
    optionsRef: Ref<TGridOptions>,
    columns: TGridColumnsApi,
    mergedData: Ref<Record<string, any>[]>,
) {
    const allCheck = ref<Record<string, { overall: number; count: number; stt: boolean }>>({});

    const checkboxControlNames = computed(() => {
        const names = new Set<string>();
        optionsRef.value.ntsControls?.forEach((c) => {
            if (c.controlType === CONTROL_TYPE.CHECKBOX) names.add(c.name);
        });
        return names;
    });

    /** makeDefault ? checkBoxKeys */
    const checkboxKeys = computed(() => {
        const keys = new Set<string>();
        const visit = (cols: TGridColumn[]) => {
            for (const col of cols) {
                if (col.group?.length) {
                    visit(col.group);
                    continue;
                }
                if (col.checkbox) keys.add(col.key);
                else if (col.ntsControl && checkboxControlNames.value.has(col.ntsControl)) {
                    keys.add(col.key);
                }
            }
        };
        visit(columns.activeFlatColumns.value);
        return [...keys];
    });

    function recomputeAllCheck(key: string) {
        const rows = mergedData.value;
        let count = 0;
        for (const row of rows) {
            if (row[key] === true) count++;
        }
        const overall = rows.length;
        allCheck.value[key] = {overall, count, stt: overall > 0 && count === overall};
    }

    function initAllChecks() {
        const next: Record<string, { overall: number; count: number; stt: boolean }> = {};
        for (const key of checkboxKeys.value) {
            const rows = mergedData.value;
            let count = 0;
            for (const row of rows) {
                if (row[key] === true) count++;
            }
            const overall = rows.length;
            next[key] = {overall, count, stt: overall > 0 && count === overall};
        }
        allCheck.value = next;
    }

    function syncAllCheck(key: string, checked: boolean) {
        const overall = mergedData.value.length;
        allCheck.value[key] = {
            overall,
            count: checked ? overall : 0,
            stt: checked && overall > 0,
        };
    }

    function onCheckboxCellChange(key: string, wasChecked: boolean, nowChecked: boolean) {
        if (!checkboxKeys.value.includes(key)) return;
        if (!allCheck.value[key]) recomputeAllCheck(key);
        const ac = allCheck.value[key];
        if (wasChecked && !nowChecked) ac.count = Math.max(0, ac.count - 1);
        else if (!wasChecked && nowChecked) ac.count = Math.min(ac.overall, ac.count + 1);
        ac.stt = ac.overall > 0 && ac.count === ac.overall;
    }

    function isHeaderChecked(key: string) {
        return allCheck.value[key]?.stt ?? false;
    }

    function hasHeaderCheckbox(key: string) {
        return checkboxKeys.value.includes(key);
    }

    watch([checkboxKeys, mergedData], () => initAllChecks(), {deep: true, immediate: true});

    return {
        allCheck,
        checkboxKeys,
        syncAllCheck,
        onCheckboxCellChange,
        isHeaderChecked,
        hasHeaderCheckbox,
        initAllChecks,
    };
}

export type TGridHeaderCheckboxApi = ReturnType<typeof useTGridHeaderCheckbox>;

/** Global export surfacewindow.nts.uk ? registerNtsUkGlobals used bydo not remove */
export const common_ui_tgrid_composables_useTGridHeaderCheckbox = {
    useTGridHeaderCheckbox,
} as const;
