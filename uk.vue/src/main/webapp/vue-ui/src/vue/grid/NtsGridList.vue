<script lang="ts" setup>
/**
 * T??ng ???ng gridlist-ko-ext ? DOM igGrid (ui-iggrid / nts-gridlist)
 */
import {computed, nextTick, onMounted, onUnmounted, ref, watch} from 'vue';
import {randomId} from '../../util/browser';
import {columnWidthFromLength, GRID_MAX_WIDTH_CHAR} from './grid-constants';
import {parseGttShellWidthProp, resolveGttShellHeightPx, resolveGttShellWidthStyle} from './gtt-shell-size';
import type {GridColumn, GridListModelValue, GridRowRecord, GridSelectionId, GridSelectedRow} from './grid-types';
import {createGridListApi, type NtsGridListExpose} from './grid-list-api';
import {
    allRowsSelected,
    columnsContentWidthPx,
    fillsShellWidth,
    formatGridCellText,
    gridListPrimaryKey,
    isRowDisabled,
    isRowSelected,
    needsHorizontalScroll,
    normalizeGridListColumns,
    resolveColWidthPx,
    resolveGridListScrollStyle,
    rowSelectionId,
    selectAllRowIds,
    toggleRowSelection,
    visibleGridColumns,
} from './grid-list-logic';
import {useIgGridHeaderScrollSync} from './useIgGridHeaderScrollSync';
import {registerSearchTarget, unregisterSearchTarget} from '../controls/search/search-target-registry';
import {setupSearchScroll} from '../controls/search/search-scroll';
import OverflowTooltipHost from '../shared/OverflowTooltipHost.vue';
import {useOverflowTooltip} from '../shared/useOverflowTooltip';

defineOptions({name: 'NtsGridList'});

const GRID_CMD = 'nts-gridlist-cmd';
const outerRef = ref<HTMLElement | null>(null);
const dataOverride = ref<GridRowRecord[] | null>(null);
const dragFromIdx = ref<number | null>(null);

const props = withDefaults(
    defineProps<{
        id?: string;
        dataSource?: GridRowRecord[];
        columns?: GridColumn[];
        primaryKey?: string;
        optionsValue?: string;
        multiple?: boolean;
        modelValue?: GridListModelValue;
        height?: number | string;
        width?: number | string;
        rows?: number;
        showHeader?: boolean;
        enable?: boolean;
        selectionDisables?: unknown[];
        tableClass?: string;
        /** KO itemDraggable ? k?o s?p x?p h?ng */
        itemDraggable?: boolean;
        enableTooltip?: boolean;
    }>(),
    {
        dataSource: () => [],
        multiple: false,
        showHeader: true,
        enable: true,
        enableTooltip: true,
        selectionDisables: () => [],
        tableClass: 'ntsGridList',
    },
);

const emit = defineEmits<{
    'update:modelValue': [value: GridListModelValue];
    selectionChange: [value: GridListModelValue];
    selectionchanging: [value: GridListModelValue];
    rowClick: [row: GridRowRecord];
    rowReorder: [detail: { from: number; to: number; rows: GridRowRecord[] }];
}>();

const {
    state: cellTooltipState,
    rebind,
    onCellMouseEnter: gridListOnCellTooltipEnter,
    onCellMouseLeave: gridListOnCellTooltipLeave,
} = useOverflowTooltip(outerRef, {
    resolveCell: (el) => el.closest('td.nts-column') as HTMLElement | null,
    boundsSelectors: ['.ui-iggrid.nts-gridlist', '.ui-iggrid'],
    delegate: false,
    enabled: () => props.enableTooltip,
});

const gridListId = computed(() => props.id ?? `grid_${randomId()}`);
const gridListScrollId = computed(() => `${gridListId.value}_scrollContainer`);
const gridListRows = computed(() => dataOverride.value ?? props.dataSource ?? []);
const pk = computed(() => gridListPrimaryKey(props.primaryKey, props.optionsValue));
const gridListRowId = (row: GridRowRecord) => rowSelectionId(row, pk.value);

const gridListColumns = computed(() =>
    normalizeGridListColumns(props.columns, gridListRows.value),
);
const gridListVisibleColumns = computed(() => visibleGridColumns(gridListColumns.value));
const gridListShellWidthPx = computed(() => parseGttShellWidthProp(props.width));

const gridListColumnsContentWidthPx = computed(() =>
    columnsContentWidthPx(
        gridListVisibleColumns.value,
        props.multiple,
        gridListShellWidthPx.value,
    ),
);

const gridListNeedsHorizontalScroll = computed(() =>
    needsHorizontalScroll(gridListShellWidthPx.value, gridListColumnsContentWidthPx.value),
);

const gridListFillsShellWidth = computed(() =>
    fillsShellWidth(gridListShellWidthPx.value, gridListNeedsHorizontalScroll.value),
);

const gridListColWidth = (col: GridColumn, colIndex: number): string =>
    resolveColWidthPx(col, colIndex, gridListVisibleColumns.value, {
        multiple: props.multiple,
        shellWidthPx: gridListShellWidthPx.value,
        fillsShell: gridListFillsShellWidth.value,
        hasFixedHeight: gridListHeight.value != null,
    });

const gridListTableWidthStyle = computed((): Record<string, string> => {
    if (!gridListNeedsHorizontalScroll.value) {
        return {};
    }
    const px = `${gridListColumnsContentWidthPx.value}px`;
    return {width: px, minWidth: px};
});

const gridListWidth = computed(() => {
    if (props.width != null) {
        return typeof props.width === 'number' ? `${props.width}px` : props.width;
    }
    let w = props.multiple ? 40 : 0;
    gridListVisibleColumns.value.forEach((col, i) => {
        const len = col.length ?? (col.width ? Math.ceil(col.width / 15) : GRID_MAX_WIDTH_CHAR);
        w += col.width ?? columnWidthFromLength(len, i === gridListVisibleColumns.value.length - 1);
    });
    return w ? `${w}px` : undefined;
});

const gridListHeight = computed(() =>
    resolveGttShellHeightPx({
        height: props.height,
        rows: props.rows,
        includeHeader: props.showHeader,
    }),
);

const gridListShellStyle = computed(() => {
    const style: Record<string, string> = {};
    if (gridListWidth.value) {
        Object.assign(style, resolveGttShellWidthStyle(gridListWidth.value));
    }
    if (gridListHeight.value != null) {
        style.height = `${gridListHeight.value}px`;
    }
    return style;
});

const gridListScrollStyle = computed(() =>
    resolveGridListScrollStyle({
        totalHeight: gridListHeight.value,
        showHeader: props.showHeader,
        needsHorizontalScroll: gridListNeedsHorizontalScroll.value,
    }),
);

useIgGridHeaderScrollSync(
    outerRef,
    () => props.showHeader,
    [gridListRows, gridListHeight, () => props.showHeader, gridListVisibleColumns, gridListNeedsHorizontalScroll],
    {horizontalScroll: () => gridListNeedsHorizontalScroll.value},
);

const gridListIsRowDisabled = (row: GridRowRecord) =>
    isRowDisabled(row, pk.value, props.selectionDisables);

const gridListIsSelected = (row: GridRowRecord) =>
    isRowSelected(row, pk.value, props.multiple, props.modelValue);

const gridListAllSelected = computed(() =>
    allRowsSelected(
        gridListRows.value,
        pk.value,
        props.multiple,
        props.modelValue,
        props.selectionDisables,
    ),
);

const gridListCellText = (row: GridRowRecord, col: GridColumn) => formatGridCellText(row, col);

const gridListDispatch = (name: string): void => {
    const el = outerRef.value;
    if (el instanceof HTMLElement) {
        el.dispatchEvent(new CustomEvent(name));
    }
};

const gridListApplySelection = (value: GridListModelValue): void => {
    emit('selectionchanging', value);
    emit('update:modelValue', value);
    emit('selectionChange', value);
    gridListDispatch('selectChange');
    gridListDispatch('selectionchanged');
};

const gridListToggleRow = (row: GridRowRecord): void => {
    if (!props.enable || gridListIsRowDisabled(row)) {
        return;
    }
    gridListApplySelection(
        toggleRowSelection(row, pk.value, props.multiple, props.modelValue),
    );
    emit('rowClick', row);
};

const gridListOnRowClick = (row: GridRowRecord, evt: MouseEvent) => {
    if ((evt.target as HTMLElement).closest('[data-role="checkbox"]')) {
        return;
    }
    gridListToggleRow(row);
};

const gridListToggleAll = () => {
    if (!props.enable || !props.multiple) {
        return;
    }
    if (gridListAllSelected.value) {
        gridListApplySelection([]);
    } else {
        gridListApplySelection(
            selectAllRowIds(gridListRows.value, pk.value, props.selectionDisables),
        );
    }
};

const gridListGetSelected = (): GridSelectedRow | GridSelectedRow[] | undefined => {
    if (props.multiple) {
        const ids = Array.isArray(props.modelValue) ? props.modelValue : [];
        return ids.map((id) => {
            const index = gridListRows.value.findIndex(
                (row) => String(gridListRowId(row)) === String(id),
            );
            return {id, index: index >= 0 ? index : 0};
        });
    }
    const id = props.modelValue;
    if (id === '' || id == null || Array.isArray(id)) {
        return undefined;
    }
    const selectedId: Exclude<GridSelectionId, null | undefined> = id;
    const index = gridListRows.value.findIndex(
        (row) => String(gridListRowId(row)) === String(selectedId),
    );
    return {id: selectedId, index: index >= 0 ? index : 0};
};

const gridListSetSelected = (selectedId: GridListModelValue): void => {
    if (!props.enable) {
        return;
    }
    if (props.multiple) {
        const ids = Array.isArray(selectedId) ? selectedId : [selectedId];
        gridListApplySelection(ids);
    } else {
        const id = Array.isArray(selectedId) ? selectedId[0] : selectedId;
        gridListApplySelection(id ?? '');
    }
};

const gridListDeselectAll = () => gridListApplySelection(props.multiple ? [] : '');

const gridListSelectAll = (): void => {
    if (!props.multiple) {
        return;
    }
    gridListApplySelection(
        selectAllRowIds(props.dataSource ?? [], pk.value, props.selectionDisables),
    );
};

const gridListOnDragStart = (ri: number, e: DragEvent): void => {
    if (!props.itemDraggable || !props.enable) {
        return;
    }
    dragFromIdx.value = ri;
    e.dataTransfer?.setData('text/plain', String(ri));
    if (e.dataTransfer) {
        e.dataTransfer.effectAllowed = 'move';
    }
};

const gridListOnDragOver = (e: DragEvent): void => {
    if (!props.itemDraggable || !props.enable) {
        return;
    }
    e.preventDefault();
    if (e.dataTransfer) {
        e.dataTransfer.dropEffect = 'move';
    }
};

const gridListOnDrop = (toIdx: number, e: DragEvent): void => {
    if (!props.itemDraggable || !props.enable) {
        return;
    }
    e.preventDefault();
    const fromIdx = dragFromIdx.value;
    dragFromIdx.value = null;
    if (fromIdx == null || fromIdx === toIdx) {
        return;
    }
    const list = [...gridListRows.value];
    const [moved] = list.splice(fromIdx, 1);
    list.splice(toIdx, 0, moved);
    dataOverride.value = list;
    emit('rowReorder', {from: fromIdx, to: toIdx, rows: list});
};

const gridListApi = createGridListApi({
    outerRef,
    scrollId: gridListScrollId,
    getSelected: gridListGetSelected,
    setSelected: gridListSetSelected,
    selectAll: gridListSelectAll,
    deselectAll: gridListDeselectAll,
    getDataSource: () => [...gridListRows.value],
    setDataSource: (rows) => {
        dataOverride.value = [...rows];
    },
    primaryKey: () => pk.value,
});

watch(
    gridListRows,
    () => {
        nextTick(() => {
            gridListApi.afterDataRendered();
            rebind();
        });
    },
    {deep: true},
);

defineExpose({
    ...gridListApi,
    getOuterElement: () => outerRef.value,
} as NtsGridListExpose);

const gridListOnCmd = (e: Event) => {
    const detail = (e as CustomEvent<{ action?: string }>).detail;
    if (detail?.action === 'selectAll') {
        gridListSelectAll();
    } else if (detail?.action === 'deselectAll') {
        gridListDeselectAll();
    }
};

let teardownSearchScroll: (() => void) | undefined;

onMounted(() => {
    const host = outerRef.value as HTMLElement | null;
    host?.addEventListener(GRID_CMD, gridListOnCmd);
    if (host) {
        teardownSearchScroll = setupSearchScroll(host, 'igGrid');
    }
    if (props.id && host) {
        registerSearchTarget(props.id, {
            mode: 'igGrid',
            element: host,
            getSelected: () => gridListApi.getSelected(),
            setSelected: (ids) => gridListApi.setSelected(ids as unknown as never),
            setDataSource: (rows) => gridListApi.setDataSource(rows),
            getDataSource: () => gridListApi.getDataSource(),
            triggerSelectChange: () => {
                host.dispatchEvent(new CustomEvent('selectionchanged'));
                queueMicrotask(() => host.dispatchEvent(new CustomEvent('selectChange')));
            },
            isMulti: () => props.multiple,
            setFiltered: (v) => host.setAttribute('filtered', v ? 'true' : 'false'),
        });
    }
});

onUnmounted(() => {
    teardownSearchScroll?.();
    (outerRef.value as HTMLElement | null)?.removeEventListener(GRID_CMD, gridListOnCmd);
    if (props.id) {
        unregisterSearchTarget(props.id);
    }
});
</script>

<template>
    <div
        ref="outerRef"
        :class="{
            disabled: !enable,
            'gtt-gridlist-h-scroll': gridListNeedsHorizontalScroll,
        }"
        :style="gridListShellStyle"
        class="ui-iggrid nts-gridlist"
        tabindex="-1"
    >
        <div v-if="showHeader" class="ui-iggrid-header-scrolldiv">
            <table
                :class="tableClass"
                :style="gridListTableWidthStyle"
                class="ntsControl ui-iggrid-headertable"
            >
                <colgroup v-if="multiple">
                    <col data-role="rs" style="width: 40px"/>
                    <col
                        v-for="(col, ci) in gridListVisibleColumns"
                        :key="`h-${col.key}`"
                        :style="{ width: gridListColWidth(col, ci) }"
                    />
                </colgroup>
                <colgroup v-else>
                    <col
                        v-for="(col, ci) in gridListVisibleColumns"
                        :key="`h-${col.key}`"
                        :style="{ width: gridListColWidth(col, ci) }"
                    />
                </colgroup>
                <thead>
                <tr class="ui-iggrid-headerrow">
                    <th
                        v-if="multiple"
                        class="ui-iggrid-rowselector-header ui-widget-header"
                        style="width: 40px"
                    >
                            <span
                                :data-chk="gridListAllSelected ? 'on' : 'off'"
                                class="ui-igcheckbox-normal"
                                data-role="checkbox"
                                @click.stop="gridListToggleAll"
                            />
                    </th>
                    <th
                        v-for="(col, ci) in gridListVisibleColumns"
                        :key="col.key"
                        :style="{ width: gridListColWidth(col, ci) }"
                        class="ui-iggrid-header ui-widget-header"
                    >
                        {{ col.headerText ?? col.header ?? '' }}
                    </th>
                </tr>
                </thead>
            </table>
        </div>

        <div
            :id="gridListScrollId"
            :style="gridListScrollStyle"
            class="ui-iggrid-scrolldiv"
        >
            <table
                :id="gridListId"
                :class="tableClass"
                :style="gridListTableWidthStyle"
                class="ntsControl ui-iggrid-table"
            >
                <colgroup v-if="multiple">
                    <col data-role="rs" style="width: 40px"/>
                    <col
                        v-for="(col, ci) in gridListVisibleColumns"
                        :key="col.key"
                        :style="{ width: gridListColWidth(col, ci) }"
                    />
                </colgroup>
                <colgroup v-else>
                    <col
                        v-for="(col, ci) in gridListVisibleColumns"
                        :key="col.key"
                        :style="{ width: gridListColWidth(col, ci) }"
                    />
                </colgroup>
                <tbody class="ui-iggrid-tablebody">
                <tr
                    v-for="(row, ri) in gridListRows"
                    :key="String(gridListRowId(row) ?? ri)"
                    :aria-selected="gridListIsSelected(row) ? 'true' : 'false'"
                    :class="{
                            'ui-ig-altrecord': ri % 2 === 1,
                            'row-disable': gridListIsRowDisabled(row),
                            'nts-gridlist-draggable': itemDraggable,
                        }"
                    :data-id="gridListRowId(row)"
                    :data-row-idx="ri"
                    :draggable="itemDraggable && enable"
                    class="ui-iggrid-record"
                    @click="gridListOnRowClick(row, $event)"
                    @dragover="gridListOnDragOver"
                    @dragstart="gridListOnDragStart(ri, $event)"
                    @drop="gridListOnDrop(ri, $event)"
                >
                    <td
                        v-if="multiple"
                        class="ui-iggrid-rowselector-class"
                        style="width: 40px"
                    >
                            <span
                                :data-chk="gridListIsSelected(row) ? 'on' : 'off'"
                                class="ui-igcheckbox-normal"
                                data-role="checkbox"
                                @click.stop="gridListToggleRow(row)"
                            />
                    </td>
                    <td
                        v-for="(col, ci) in gridListVisibleColumns"
                        :key="col.key"
                        :class="[
                                col.columnCssClass,
                                {
                                    'ui-iggrid-selectedcell': gridListIsSelected(row),
                                    'ui-state-active': gridListIsSelected(row),
                                },
                            ]"
                        :style="{ width: gridListColWidth(col, ci) }"
                        class="nts-column"
                        @mouseenter="gridListOnCellTooltipEnter"
                        @mouseleave="gridListOnCellTooltipLeave"
                    >
                        <span v-html="gridListCellText(row, col)"/>
                    </td>
                </tr>
                </tbody>
            </table>
        </div>
        <OverflowTooltipHost
            v-if="enableTooltip"
            :left="cellTooltipState.left"
            :max-width="cellTooltipState.maxWidth"
            :min-width="cellTooltipState.minWidth"
            :text="cellTooltipState.text"
            :top="cellTooltipState.top"
            :visible="cellTooltipState.visible"
        />
    </div>
</template>
