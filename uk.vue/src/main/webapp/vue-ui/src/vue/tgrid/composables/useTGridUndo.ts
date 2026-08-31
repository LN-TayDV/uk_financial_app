import {ref} from 'vue';

/** su.annuler ? edit historyCtrl+Z */
export interface UndoCellEntry {
    rowId: any;
    columnKey: string;
    oldValue: any;
}

export interface UndoSession {
    id: string;
    entries: UndoCellEntry[];
}

export function useTGridUndo(
    applyCellValue: (rowId: any, columnKey: string, value: any) => void,
) {
    const history = ref<UndoSession[]>([]);
    let suppressRecord = false;

    function pushSession(entries: UndoCellEntry[]) {
        if (suppressRecord || entries.length === 0) return;
        history.value.push({
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            entries,
        });
        if (history.value.length > 50) history.value.shift();
    }

    function recordChange(rowId: any, columnKey: string, oldValue: any, newValue: any) {
        if (suppressRecord) return;
        if (oldValue === newValue) return;
        pushSession([{rowId, columnKey, oldValue}]);
    }

    function recordBatch(entries: UndoCellEntry[]) {
        pushSession(entries);
    }

    /** su.annuler */
    function annuler() {
        const sess = history.value.pop();
        if (!sess) return;
        suppressRecord = true;
        try {
            for (const e of sess.entries) {
                applyCellValue(e.rowId, e.columnKey, e.oldValue);
            }
        } finally {
            suppressRecord = false;
        }
    }

    function clearHistory() {
        history.value = [];
    }

    function handleKeyDown(e: KeyboardEvent) {
        if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 'z') return;
        e.preventDefault();
        annuler();
    }

    return {
        history,
        recordChange,
        recordBatch,
        annuler,
        clearHistory,
        handleKeyDown,
        isRecordingSuppressed: () => suppressRecord,
    };
}

export type TGridUndoApi = ReturnType<typeof useTGridUndo>;

/** Global export surfacewindow.nts.uk ? registerNtsUkGlobals used bydo not remove */
export const common_ui_tgrid_composables_useTGridUndo = {
    useTGridUndo,
} as const;
