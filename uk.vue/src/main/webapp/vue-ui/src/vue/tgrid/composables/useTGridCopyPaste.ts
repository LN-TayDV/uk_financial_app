import {ref} from 'vue';

import type {TGridColumn, TGridRowId} from '../types';

import type {UndoCellEntry} from './useTGridUndo';

import {normalizePasteValue} from '../paste-normalize';

import type {TGridCoreApi} from './useTGridCore';

import type {TGridControlsApi} from './useTGridControls';

import type {TGridPagingApi} from './useTGridPaging';

import type {TGridSelectionApi} from './useTGridSelection';

/** su.copieData / collerData — copy and paste */

export function useTGridCopyPaste(
    core: TGridCoreApi,
    selection: TGridSelectionApi,
    paging: TGridPagingApi,
    columns: { activeFlatColumns: { value: TGridColumn[] } },
    controls: TGridControlsApi,
    getCellValue: (row: Record<string, unknown>, col: TGridColumn) => unknown,
    applyCellValue: (id: TGridRowId, key: string, value: unknown) => boolean,
    recordBatch?: (entries: UndoCellEntry[]) => void,
    trySpecialPaste?: (
        rowId: TGridRowId,
        columnKey: string,
        pastedText: string,
        origValue: unknown,
    ) => Promise<boolean>,
) {

    const clipboardText = ref('');

    const enabled = () => !!core.copyFeature.value;

    function getColumnKeys(): string[] {

        return columns.activeFlatColumns.value.map((c) => c.key);

    }

    function getSelectionBounds(): {

        minRow: number;

        maxRow: number;

        minColIdx: number;

        maxColIdx: number;

        columnKeys: string[];

    } | null {

        const keys = getColumnKeys();

        const rowIndices = Object.keys(selection.selectedCells.value).map(Number);

        if (!rowIndices.length) return null;

        let minColIdx = keys.length;

        let maxColIdx = -1;

        for (const ri of rowIndices) {

            for (const ck of selection.selectedCells.value[ri] ?? []) {

                const idx = keys.indexOf(ck);

                if (idx >= 0) {

                    minColIdx = Math.min(minColIdx, idx);

                    maxColIdx = Math.max(maxColIdx, idx);

                }

            }

        }

        if (maxColIdx < 0) return null;

        return {

            minRow: Math.min(...rowIndices),

            maxRow: Math.max(...rowIndices),

            minColIdx,

            maxColIdx,

            columnKeys: keys,

        };

    }

    function isEditableCell(rowIndex: number, columnKey: string): boolean {

        const row = paging.pageData.value[rowIndex];

        if (!row) return false;

        const col = columns.activeFlatColumns.value.find((c) => c.key === columnKey);

        if (!col) return false;

        const type = controls.getControlType(col, row);

        return type === 'TextBox' || type === 'ComboBox' || type === 'DatePicker';

    }

    function cellExportValue(rowIndex: number, columnKey: string): string {

        const row = paging.pageData.value[rowIndex];

        if (!row) return '';

        const col = columns.activeFlatColumns.value.find((c) => c.key === columnKey);

        if (!col) return '';

        const v = getCellValue(row, col);

        if (v == null) return '';

        return String(v);

    }

    /** su.copieData */

    async function copieData(coupe = false): Promise<string | null> {

        const bounds = getSelectionBounds();

        if (!bounds) return null;

        const undoEntries: UndoCellEntry[] = [];

        const lines: string[] = [];

        for (let r = bounds.minRow; r <= bounds.maxRow; r++) {

            const cells: string[] = [];

            for (let c = bounds.minColIdx; c <= bounds.maxColIdx; c++) {

                const ck = bounds.columnKeys[c];

                const selected = selection.selectedCells.value[r]?.has(ck);

                if (!selected) {

                    cells.push('');

                    continue;

                }

                cells.push(cellExportValue(r, ck));

                if (coupe && isEditableCell(r, ck)) {

                    const row = paging.pageData.value[r];

                    const col = columns.activeFlatColumns.value.find((x) => x.key === ck)!;

                    undoEntries.push({

                        rowId: row[core.primaryKey.value],

                        columnKey: ck,

                        oldValue: getCellValue(row, col),

                    });

                    applyCellValue(row[core.primaryKey.value], ck, '');

                }

            }

            lines.push(cells.join('\t'));

        }

        if (coupe && undoEntries.length) recordBatch?.(undoEntries);

        const text = lines.join('\n');

        clipboardText.value = text;

        try {

            await navigator.clipboard.writeText(text);

        } catch {

            /* fallback */

        }

        return text;

    }

    /** su.collerData */
    async function collerData(text: string) {

        const bounds = getSelectionBounds();

        const anchor = selection.lastSelected.value ?? (bounds

            ? {rowIndex: bounds.minRow, columnKey: bounds.columnKeys[bounds.minColIdx]}

            : null);

        if (!anchor) return;

        const startRow = anchor.rowIndex;

        const keys = getColumnKeys();

        const startColIdx = keys.indexOf(anchor.columnKey);

        if (startColIdx < 0) return;

        const rows = text.split(/\r?\n/);

        if (rows.length === 1 && rows[0] === '') return;

        const undoEntries: UndoCellEntry[] = [];

        for (let ri = 0; ri < rows.length; ri++) {
            const line = rows[ri];
            const cols = line.split('\t');

            for (let ci = 0; ci < cols.length; ci++) {
                const rowIndex = startRow + ri;
                const colIdx = startColIdx + ci;
                if (colIdx >= keys.length) continue;

                const columnKey = keys[colIdx];
                if (!isEditableCell(rowIndex, columnKey)) continue;

                const val = cols[ci].trim();
                if (val === 'null') continue;

                const row = paging.pageData.value[rowIndex];
                if (!row) continue;

                const col = columns.activeFlatColumns.value.find((c) => c.key === columnKey)!;
                const rowId = row[core.primaryKey.value];
                const oldValue = getCellValue(row, col);
                const controlType = controls.getControlType(col, row);
                const controlDef = controls.getControlDef(controls.getControlName(col, row));
                const nextVal = normalizePasteValue(val, col, row, rowId, controlType, controlDef ?? undefined);

                if (trySpecialPaste) {
                    const handled = await trySpecialPaste(rowId, columnKey, val, oldValue);
                    if (handled) continue;
                }

                undoEntries.push({rowId, columnKey, oldValue});
                applyCellValue(rowId, columnKey, nextVal);
            }
        }

        if (undoEntries.length) recordBatch?.(undoEntries);
    }

    async function pasteFromClipboard() {

        try {

            const text = await navigator.clipboard.readText();

            await collerData(text);
        } catch {

            if (clipboardText.value) await collerData(clipboardText.value);

        }

    }

    function handleKeyDown(e: KeyboardEvent) {

        if (!enabled()) return;

        if (!e.ctrlKey && !e.metaKey) return;

        const k = e.key.toLowerCase();

        if (k === 'c') {

            e.preventDefault();

            void copieData(false);

        } else if (k === 'x') {

            e.preventDefault();

            void copieData(true);

        } else if (k === 'v') {

            e.preventDefault();

            void pasteFromClipboard();

        }

    }

    return {

        clipboardText,

        enabled,

        copieData,

        collerData,

        pasteFromClipboard,

        handleKeyDown,

    };

}

export type TGridCopyPasteApi = ReturnType<typeof useTGridCopyPaste>;

/** Global export surfacewindow.nts.uk ? registerNtsUkGlobals used bydo not remove */
export const common_ui_tgrid_composables_useTGridCopyPaste = {
    useTGridCopyPaste,
} as const;
