import {ref, type Ref} from 'vue';

import {CELL_COLOR, CELL_COLOR_ALL} from '../cell-colors';
import {FEATURE, type TGridOptions, type TGridRowId} from '../types';
import {findFeature} from './utils';
import type {TGridDataSourceApi} from './useTGridDataSource';

/** tt.pushState / setState / clearState + CellStyles initial state */
export function useTGridCellState(
    dataSource: TGridDataSourceApi,
    optionsRef?: Ref<TGridOptions>,
) {
    const cellStates = ref<Record<string, Record<string, string[]>>>({});

    /** CellStyles feature ? apply initial states */
    function applyInitialCellStyles(): void {
        if (!optionsRef) return;
        const ft = findFeature<{ name: typeof FEATURE.CELL_STYLE; states?: { rowId: TGridRowId; columnKey: string; state: string[] }[] }>(optionsRef.value.features, FEATURE.CELL_STYLE);
        const states = ft?.states ?? [];
        for (const s of states) {
            if (!s.rowId || !s.columnKey || !s.state?.length) continue;
            setState(s.rowId, s.columnKey, s.state);
        }
    }

    function getCellStateClasses(id: TGridRowId, key: string): string[] {
        return cellStates.value[String(id)]?.[key] ?? [];
    }

    function isCellLocked(id: TGridRowId, key: string): boolean {
        return getCellStateClasses(id, key).includes(CELL_COLOR.Lock);
    }

    function isCellStateDisabled(id: TGridRowId, key: string): boolean {
        return getCellStateClasses(id, key).includes(CELL_COLOR.Disable);
    }

    function setState(id: TGridRowId, key: string, states: string[]) {
        const sid = String(id);
        if (!cellStates.value[sid]) cellStates.value[sid] = {};
        const unique = [...new Set(states)];
        cellStates.value[sid][key] = unique;
        if (unique.includes(CELL_COLOR.Disable)) {
            dataSource.disableNtsControlAt(id, key);
        }
    }

    function clearState(ids: TGridRowId[], key?: string) {
        for (const id of ids) {
            const sid = String(id);
            if (key) {
                const states = cellStates.value[sid]?.[key] ?? [];
                if (states.includes(CELL_COLOR.Disable)) {
                    dataSource.enableNtsControlAt(id, key);
                }
                if (cellStates.value[sid]) delete cellStates.value[sid][key];
            } else {
                const rowMap = cellStates.value[sid];
                if (rowMap) {
                    for (const k of Object.keys(rowMap)) {
                        if (rowMap[k].includes(CELL_COLOR.Disable)) {
                            dataSource.enableNtsControlAt(id, k);
                        }
                    }
                }
                delete cellStates.value[sid];
            }
        }
    }

    function clearAllStates() {
        for (const sid of Object.keys(cellStates.value)) {
            const rowMap = cellStates.value[sid];
            for (const key of Object.keys(rowMap)) {
                if (rowMap[key].includes(CELL_COLOR.Disable)) {
                    dataSource.enableNtsControlAt(sid, key);
                }
            }
        }
        cellStates.value = {};
    }

    function popState(id: TGridRowId, key: string, states?: string[]) {
        const sid = String(id);
        const current = cellStates.value[sid]?.[key];
        if (!current) return;
        const removeSet = new Set(states ?? CELL_COLOR_ALL);
        const next = current.filter((s) => !removeSet.has(s));
        if (removeSet.has(CELL_COLOR.Disable) && current.includes(CELL_COLOR.Disable)) {
            dataSource.enableNtsControlAt(id, key);
        }
        if (next.length === 0) {
            delete cellStates.value[sid][key];
        } else {
            cellStates.value[sid][key] = next;
        }
    }

    return {
        cellStates,
        getCellStateClasses,
        isCellLocked,
        isCellStateDisabled,
        setState,
        clearState,
        clearAllStates,
        popState,
        applyInitialCellStyles,
    };
}

export type TGridCellStateApi = ReturnType<typeof useTGridCellState>;

/** Global export surfacewindow.nts.uk ? registerNtsUkGlobals used bydo not remove */
export const common_ui_tgrid_composables_useTGridCellState = {
    useTGridCellState,
} as const;
