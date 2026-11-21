import {ref} from 'vue';

/** lch ? cell selectionShift range / Ctrl multiple */
export interface TGridLastSelected {
    rowIndex: number;
    columnKey: string;
}

export function useTGridSelection() {
    const selectedCells = ref<Record<number, Set<string>>>({});
    const lastSelected = ref<TGridLastSelected | null>(null);

    function isCellSelected(rowIndex: number, columnKey: string): boolean {
        return selectedCells.value[rowIndex]?.has(columnKey) ?? false;
    }

    function clearAll() {
        selectedCells.value = {};
        lastSelected.value = null;
    }

    function addCell(rowIndex: number, columnKey: string, notLast = false) {
        const next = {...selectedCells.value};
        if (!next[rowIndex]) next[rowIndex] = new Set();
        else next[rowIndex] = new Set(next[rowIndex]);
        next[rowIndex].add(columnKey);
        selectedCells.value = next;
        if (!notLast) lastSelected.value = {rowIndex, columnKey};
    }

    function selectCell(rowIndex: number, columnKey: string) {
        addCell(rowIndex, columnKey);
    }

    /** lch.cellInRange ? rectangular range selection */
    function selectRange(
        fromRow: number,
        toRow: number,
        fromColKey: string,
        toColKey: string,
        columnKeys: string[],
    ) {
        const minRow = Math.min(fromRow, toRow);
        const maxRow = Math.max(fromRow, toRow);
        const fromIdx = columnKeys.indexOf(fromColKey);
        const toIdx = columnKeys.indexOf(toColKey);
        if (fromIdx < 0 || toIdx < 0) return;
        const minCol = Math.min(fromIdx, toIdx);
        const maxCol = Math.max(fromIdx, toIdx);
        const next: Record<number, Set<string>> = {};
        for (let r = minRow; r <= maxRow; r++) {
            next[r] = new Set();
            for (let c = minCol; c <= maxCol; c++) {
                next[r].add(columnKeys[c]);
            }
        }
        selectedCells.value = next;
    }

    /** lch.checkUp mousedown */
    function handleCellMouseDown(
        rowIndex: number,
        columnKey: string,
        columnKeys: string[],
        e: MouseEvent,
    ) {
        if (e.shiftKey && lastSelected.value) {
            selectRange(
                lastSelected.value.rowIndex,
                rowIndex,
                lastSelected.value.columnKey,
                columnKey,
                columnKeys,
            );
            return;
        }
        if (!e.ctrlKey) clearAll();
        selectCell(rowIndex, columnKey);
    }

    return {
        selectedCells,
        lastSelected,
        isCellSelected,
        clearAll,
        selectCell,
        selectRange,
        handleCellMouseDown,
    };
}

export type TGridSelectionApi = ReturnType<typeof useTGridSelection>;

/** Global export surfacewindow.nts.uk ? registerNtsUkGlobals used bydo not remove */
export const common_ui_tgrid_composables_useTGridSelection = {
    useTGridSelection,
} as const;
