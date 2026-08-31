/**
 * CellMerging ? mgrid mc moduleequivalentrowMergeStrategy / mergeStrategy
 */
import {computed, type Ref} from 'vue';
import {findFeature} from './utils';
import type {TGridColumn, TGridOptions} from '../types';

const CELL_MERGE_FLT = 'CellMerging';
const CELL_MERGED_CLS = 'mgrid-cell-merged';
const CELL_ROW_MERGING_CLS = 'mgrid-cell-row-merging';
const CELL_MERGING_CLS = 'mgrid-cell-merging';

interface MergeColumnSetting {
    columnKey: string;
    mergeStrategy?: (
        prev: Record<string, any> | undefined,
        current: Record<string, any>,
        next: Record<string, any> | undefined,
        key: string,
    ) => boolean;
}

interface CellMergingFeature {
    rowMergeStrategy?: (row: Record<string, any>, key: string) => boolean;
    columnSettings?: MergeColumnSetting[];
}

export interface TGridCellMergeView {
    skip: boolean;
    colspan: number;
    rowspan: number;
    classes: string[];
}

export function useTGridCellMerging(optionsRef: Ref<TGridOptions>) {
    const mergeFeature = computed(
        () => findFeature(optionsRef.value.features, CELL_MERGE_FLT) as CellMergingFeature | undefined,
    );

    function buildMergeMap(
        rows: Record<string, any>[],
        columns: TGridColumn[],
    ): Record<number, Record<string, TGridCellMergeView>> {
        const ft = mergeFeature.value;
        const map: Record<number, Record<string, TGridCellMergeView>> = {};
        if (!ft) return map;

        const keys = columns.map((c) => c.key);
        const consumedColspan = new Set<string>();
        const consumedRowspan = new Set<string>();

        rows.forEach((row, rowIdx) => {
            map[rowIdx] = {};
            for (const col of columns) {
                const key = col.key;
                const cellKey = `${rowIdx}:${key}`;
                if (consumedColspan.has(cellKey) || consumedRowspan.has(cellKey)) {
                    map[rowIdx][key] = {skip: true, colspan: 1, rowspan: 1, classes: [CELL_MERGED_CLS]};
                    continue;
                }

                let colspan = 1;
                let rowspan = 1;
                const classes: string[] = [];

                if (ft.rowMergeStrategy?.(row, key) === true) {
                    classes.push(CELL_MERGING_CLS);
                    colspan = 2;
                    consumedColspan.add(`${rowIdx}:${keys[keys.indexOf(key) + 1] ?? key}`);
                }

                const colSet = ft.columnSettings?.find((s) => s.columnKey === key);
                if (colSet?.mergeStrategy) {
                    const prev = rowIdx > 0 ? rows[rowIdx - 1] : undefined;
                    const next = rowIdx < rows.length - 1 ? rows[rowIdx + 1] : undefined;
                    // skip when same as previous rowExcel-style rowspan
                    if (prev && colSet.mergeStrategy(prev, row, next, key) === true) {
                        map[rowIdx][key] = {skip: true, colspan: 1, rowspan: 1, classes: [CELL_MERGED_CLS]};
                        continue;
                    }
                    let span = 1;
                    for (let r = rowIdx + 1; r < rows.length; r++) {
                        const p = rows[r - 1];
                        const n = rows[r];
                        const nnext = r + 1 < rows.length ? rows[r + 1] : undefined;
                        if (!colSet.mergeStrategy(p, n, nnext, key)) break;
                        span++;
                        consumedRowspan.add(`${r}:${key}`);
                    }
                    if (span > 1) {
                        classes.push(CELL_ROW_MERGING_CLS);
                        rowspan = span;
                    }
                }

                map[rowIdx][key] = {skip: false, colspan, rowspan, classes};
            }
        });

        return map;
    }

    function getMergeView(
        mergeMap: Record<number, Record<string, TGridCellMergeView>>,
        rowIdx: number,
        columnKey: string,
    ): TGridCellMergeView {
        return mergeMap[rowIdx]?.[columnKey] ?? {skip: false, colspan: 1, rowspan: 1, classes: []};
    }

    return {mergeFeature, buildMergeMap, getMergeView, CELL_MERGED_CLS};
}

export const common_ui_tgrid_composables_useTGridCellMerging = {
    useTGridCellMerging,
} as const;
