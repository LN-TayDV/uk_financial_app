/**
 * buttontable-jquery-ext — imperative API
 */
import type {Reactive, Ref} from 'vue';

export interface TableButtonCell {
    id?: string;
    label?: string;
    text?: string;
    row?: number;
    col?: number;
    enable?: boolean;
    tooltip?: string;
}

export interface TableButtonCellInfo {
    data: TableButtonCell | null;
    rowIdx: number;
    columnIdx: number;
}

export interface TableButtonState {
    cells: TableButtonCell[];
    rows: number;
    cols: number;
    modelValue: string;
    width: number;
    selectedKey: string | null;
    mode: 'master' | 'select';
}

function cellKey(row: number, col: number): string {
    return `${row}-${col}`;
}

export function useTableButtonState(initial: Partial<TableButtonState> = {}) {
    const state = {
        cells: [...(initial.cells ?? [])],
        rows: initial.rows ?? 1,
        cols: initial.cols ?? 1,
        modelValue: initial.modelValue ?? '',
        width: initial.width ?? 400,
        selectedKey: initial.selectedKey ?? null,
        mode: initial.mode ?? 'select',
    };

    function getCellAt(row: number, col: number): TableButtonCell | null {
        const found = state.cells.find((c) => c.row === row && c.col === col);
        if (found) return {...found};
        const idx = row * state.cols + col;
        const flat = state.cells[idx];
        return flat ? {...flat, row, col} : null;
    }

    function toFlatSource(): TableButtonCell[] {
        const result: TableButtonCell[] = [];
        for (let r = 0; r < state.rows; r++) {
            for (let c = 0; c < state.cols; c++) {
                result.push(getCellAt(r, c) ?? {});
            }
        }
        return result;
    }

    function getDataSource(): TableButtonCell[] {
        return toFlatSource();
    }

    function setDataSource(source: TableButtonCell[]): void {
        const next: TableButtonCell[] = [];
        for (let r = 0; r < state.rows; r++) {
            for (let c = 0; c < state.cols; c++) {
                const cell = source[r * state.cols + c];
                if (cell && (cell.text || cell.label)) {
                    next.push({...cell, row: r, col: c});
                }
            }
        }
        state.cells = next;
    }

    function getColumn(): number {
        return state.cols;
    }

    function setColumn(cols: number): void {
        state.cols = cols;
    }

    function getRow(): number {
        return state.rows;
    }

    function setRow(rows: number): void {
        state.rows = rows;
    }

    function setCellValue(row: number, col: number, data: TableButtonCell | null): void {
        const key = cellKey(row, col);
        state.cells = state.cells.filter((c) => !(c.row === row && c.col === col));
        if (data && (data.text || data.label)) {
            state.cells.push({...data, row, col});
        }
        if (state.selectedKey === key && !(data?.text || data?.label)) {
            state.selectedKey = null;
        }
    }

    function cellAt(row: number, col: number): TableButtonCellInfo {
        const data = getCellAt(row, col);
        return {data, rowIdx: row, columnIdx: col};
    }

    function getSelectedCells(): TableButtonCellInfo[] {
        if (!state.selectedKey) return [];
        const [row, col] = state.selectedKey.split('-').map(Number);
        return [cellAt(row, col)];
    }

    function setSelectedCell(row: number, col: number): void {
        const data = getCellAt(row, col);
        const key = cellKey(row, col);
        if (!data?.text && !data?.label) {
            state.selectedKey = null;
            return;
        }
        state.selectedKey = state.selectedKey === key ? null : key;
    }

    function clearSelectedCellAt(row: number, col: number): void {
        if (state.selectedKey === cellKey(row, col)) {
            state.selectedKey = null;
        }
    }

    function clearAllSelectedCells(): void {
        state.selectedKey = null;
    }

    function getDataCells(): TableButtonCellInfo[] {
        const out: TableButtonCellInfo[] = [];
        for (let r = 0; r < state.rows; r++) {
            for (let c = 0; c < state.cols; c++) {
                const data = getCellAt(r, c);
                if (data?.text || data?.label) {
                    out.push({data, rowIdx: r, columnIdx: c});
                }
            }
        }
        return out;
    }

    function init(option: Partial<TableButtonState> & {
        source?: TableButtonCell[];
        column?: number;
        row?: number
    }): TableButtonState {
        if (option.cells) state.cells = [...option.cells];
        if (option.source) setDataSource(option.source);
        if (option.rows != null) state.rows = option.rows;
        if (option.cols != null) state.cols = option.cols;
        if (option.column != null) state.cols = option.column;
        if (option.row != null) state.rows = option.row;
        if (option.width != null) state.width = option.width;
        if (option.mode != null) state.mode = option.mode;
        return {...state};
    }

    /** Dispatch $.fn.ntsButtonTable(method, ...) */
    function dispatch(method: string, option?: unknown, option2?: unknown, option3?: unknown): unknown {
        switch (method) {
            case 'init':
                return init((option ?? {}) as Partial<TableButtonState> & { source?: TableButtonCell[] });
            case 'dataSource':
                if (option == null || !Array.isArray(option)) return getDataSource();
                setDataSource(option as TableButtonCell[]);
                return undefined;
            case 'column':
                if (option == null) return getColumn();
                setColumn(option as number);
                return undefined;
            case 'row':
                if (option == null) return getRow();
                setRow(option as number);
                return undefined;
            case 'cellAt':
                return cellAt(option as number, option2 as number);
            case 'setCellValue':
                setCellValue(option as number, option2 as number, option3 as TableButtonCell | null);
                return undefined;
            case 'getSelectedCells':
                return getSelectedCells();
            case 'setSelectedCell':
                setSelectedCell(option as number, option2 as number);
                return undefined;
            case 'clearSelectedCellAt':
                clearSelectedCellAt(option as number, option2 as number);
                return undefined;
            case 'clearAllSelectedCells':
                clearAllSelectedCells();
                return undefined;
            case 'getDataCells':
                return getDataCells();
            default:
                return undefined;
        }
    }

    return {
        state,
        dispatch,
        getDataSource,
        setDataSource,
        getColumn,
        setColumn,
        getRow,
        setRow,
        init,
        cellAt,
        setCellValue,
        getSelectedCells,
        setSelectedCell,
        clearAllSelectedCells,
        getDataCells,
    };
}

export function bindTableButtonExpose(
    dispatch: (method: string, option?: unknown, option2?: unknown, option3?: unknown) => unknown,
    stateRef: Ref<TableButtonState> | Reactive<TableButtonState>,
) {
    const assign = (patch: Partial<TableButtonState>) => {
        Object.assign(stateRef as TableButtonState, patch);
    };
    return {
        init: (option: Partial<TableButtonState> & { source?: TableButtonCell[] }) => {
            const r = dispatch('init', option) as TableButtonState;
            assign(r);
        },
        dataSource: (cells?: TableButtonCell[]) => {
            if (cells === undefined) return dispatch('dataSource') as TableButtonCell[];
            dispatch('dataSource', cells);
            assign({cells: [...cells]});
        },
        column: (cols?: number) => {
            if (cols === undefined) return dispatch('column') as number;
            dispatch('column', cols);
            assign({cols});
        },
        row: (rows?: number) => {
            if (rows === undefined) return dispatch('row') as number;
            dispatch('row', rows);
            assign({rows});
        },
        cellAt: (row: number, col: number) => dispatch('cellAt', row, col) as TableButtonCellInfo,
        setCellValue: (row: number, col: number, data: TableButtonCell | null) => {
            dispatch('setCellValue', row, col, data);
            assign({
                cells: [...(stateRef as TableButtonState).cells],
                selectedKey: (stateRef as TableButtonState).selectedKey
            });
        },
        getSelectedCells: () => dispatch('getSelectedCells') as TableButtonCellInfo[],
        setSelectedCell: (row: number, col: number) => {
            dispatch('setSelectedCell', row, col);
            assign({selectedKey: (stateRef as TableButtonState).selectedKey});
        },
        clearSelectedCellAt: (row: number, col: number) => dispatch('clearSelectedCellAt', row, col),
        clearAllSelectedCells: () => {
            dispatch('clearAllSelectedCells');
            assign({selectedKey: null});
        },
        getDataCells: () => dispatch('getDataCells') as TableButtonCellInfo[],
        ntsButtonTable: dispatch,
    };
}

export const common_ui_controls_buttons_useTableButton = {
    useTableButtonState,
    bindTableButtonExpose,
} as const;
