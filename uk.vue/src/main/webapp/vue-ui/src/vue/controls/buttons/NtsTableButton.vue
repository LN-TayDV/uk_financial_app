<script lang="ts" setup>
/** buttontable-ko-ext / ntsButtonTable */
import {computed, reactive, watch} from 'vue';
import {bindTableButtonExpose, useTableButtonState} from './useTableButton';

defineOptions({name: 'NtsTableButton'});

export interface TableButtonCell {
    id?: string;
    label?: string;
    text?: string;
    row: number;
    col: number;
    enable?: boolean;
    tooltip?: string;
}

const props = withDefaults(
    defineProps<{
        cells?: TableButtonCell[];
        rows?: number;
        cols?: number;
        modelValue?: string;
        width?: number;
    }>(),
    {cells: () => [], rows: 1, cols: 1, width: 400},
);

function resolveSelectedKey(cells: TableButtonCell[], modelValue?: string): string | null {
    if (!modelValue) return null;
    const hit = cells.find((c) => c.id === modelValue);
    return hit ? `${hit.row}-${hit.col}` : null;
}

const tableState = reactive({
    cells: [...props.cells],
    rows: props.rows,
    cols: props.cols,
    modelValue: props.modelValue ?? '',
    width: props.width,
    selectedKey: resolveSelectedKey(props.cells, props.modelValue),
    mode: 'select' as const,
});

watch(
    () => props.modelValue,
    (id) => {
        tableState.modelValue = id ?? '';
        tableState.selectedKey = resolveSelectedKey(tableState.cells, id);
    },
);

watch(
    () => props.cells,
    (cells) => {
        tableState.cells = [...cells];
        tableState.selectedKey = resolveSelectedKey(cells, props.modelValue);
    },
    {deep: true},
);

const {dispatch} = useTableButtonState(tableState);

defineExpose(bindTableButtonExpose(dispatch, tableState));

const emit = defineEmits<{
    'update:modelValue': [id: string];
    click: [id: string];
}>();

const cellMap = computed(() => {
    const map = new Map<string, TableButtonCell>();
    for (const cell of tableState.cells) {
        map.set(`${cell.row}-${cell.col}`, cell);
    }
    return map;
});

const rowIndexes = computed(() => Array.from({length: tableState.rows}, (_, i) => i));
const colIndexes = computed(() => Array.from({length: tableState.cols}, (_, i) => i));

const getCell = (row: number, col: number) => cellMap.value.get(`${row}-${col}`);

const cellText = (cell?: TableButtonCell) => {
    if (!cell) return '+';
    const t = cell.text ?? cell.label;
    return t?.trim() ? t : '+';
};

const hasData = (cell?: TableButtonCell) => {
    if (!cell) return false;
    const t = cell.text ?? cell.label;
    return !!t?.trim();
};

const cellId = (cell: TableButtonCell | undefined, row: number, col: number) =>
    cell?.id ?? `r${row}c${col}`;

const colWidth = computed(() => {
    if (!tableState.width || !tableState.cols) return 100;
    return tableState.width / tableState.cols;
});

const buttonWidth = computed(() => {
    if (!tableState.width || !tableState.cols) return 90;
    return tableState.width / tableState.cols - 10;
});

const onClick = (cell: TableButtonCell | undefined, row: number, col: number, event: MouseEvent) => {
    const releaseFocus = () => {
        (event.currentTarget as HTMLButtonElement | null)?.blur();
    };

    if (cell?.enable === false) return;
    const key = `${row}-${col}`;
    if (tableState.mode === 'select') {
        if (!hasData(cell)) {
            tableState.selectedKey = null;
            emit('update:modelValue', '' as any);
            releaseFocus();
            return;
        }
        tableState.selectedKey = tableState.selectedKey === key ? null : key;
        if (tableState.selectedKey) {
            const id = cellId(cell, row, col);
            emit('update:modelValue', id as any);
            emit('click', id as any);
        } else {
            emit('update:modelValue', '' as any);
        }
        releaseFocus();
        return;
    }
    if (!hasData(cell)) return;
    const id = cellId(cell, row, col);
    emit('update:modelValue', id as any);
    emit('click', id as any);
    releaseFocus();
};

const isCellSelected = (row: number, col: number) => tableState.selectedKey === `${row}-${col}`;
</script>

<template>
    <table
        :style="{ width: tableState.width ? `${tableState.width}px` : undefined }"
        class="ntsButtonTable ntsTable"
    >
        <colgroup class="col-definition">
            <col v-for="col in colIndexes" :key="col" :style="{ width: `${colWidth}px` }"/>
        </colgroup>
        <tbody>
        <tr
            v-for="row in rowIndexes"
            :key="row"
            class="ntsRow ntsButtonTableRow"
        >
            <td
                v-for="col in colIndexes"
                :key="col"
                :column-idx="col"
                :row-idx="row"
                class="ntsCell ntsButtonTableCell"
            >
                <button
                    :class="{
                            ntsButtonCellData: hasData(getCell(row, col)),
                            ntsButtonCellSelected: isCellSelected(row, col),
                        }"
                    :disabled="getCell(row, col)?.enable === false"
                    :style="{ width: `${buttonWidth}px` }"
                    :title="getCell(row, col)?.tooltip"
                    class="ntsButtonCell ntsButtonTableButton"
                    type="button"
                    @click="onClick(getCell(row, col), row, col, $event)"
                >
                    {{ cellText(getCell(row, col)) }}
                </button>
            </td>
        </tr>
        </tbody>
    </table>
</template>
