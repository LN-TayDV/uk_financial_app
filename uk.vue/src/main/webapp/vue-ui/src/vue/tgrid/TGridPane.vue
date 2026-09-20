<script lang="ts" setup>
import {computed} from 'vue';

import type {TGridColumn} from './types';

import type {TGridTemplateApi} from './useTGrid';

import TGridCell from './TGridCell.vue';

import NtsCheckbox from '../controls/forms/NtsCheckbox.vue';

import {flattenColumns} from './synthesize-headers';
import {defaultColumnWidth, HEADER_HEIGHT} from './constants';

const props = defineProps<{

    paneClass: 'mgrid-fixed' | 'mgrid-free';

    isHeader?: boolean;

    headerHeight?: number;

    headerLevels: Record<number, TGridColumn[]>;

    columns: TGridColumn[];

    grid: TGridTemplateApi;

    rows?: Record<string, any>[];

    /** virtual scroll ? { row, index } */
    displayRows?: { row: Record<string, any>; index: number }[];

}>();

const tableClass = computed(() => `${props.paneClass}-table`);

const leafColumns = computed(() => flattenColumns(props.columns));

const columnKeys = computed(() => leafColumns.value.map((c) => c.key));

const levelKeys = computed(() =>

    Object.keys(props.headerLevels)

        .map(Number)

        .sort((a, b) => a - b),
);

const colWidth = (col: TGridColumn) => {

    const w = props.grid.columnResize?.enabled?.()

        ? props.grid.columnResize.getEffectiveWidth(col)

        : col.width;

    if (w == null) return `${defaultColumnWidth(col)}px`;

    return typeof w === 'number' ? `${w}px` : w;

};

/** tgrid.ts ? colgroup column width totalheader/body same pxbody wrapper scroll padding outside table */
const tableWidthPx = computed(() =>
    leafColumns.value.reduce((sum, col) => {
        const w = props.grid.columnResize?.enabled?.()
            ? props.grid.columnResize.getEffectiveWidth(col)
            : col.width;
        if (w == null) return sum + defaultColumnWidth(col);
        if (typeof w === 'number') return sum + w;
        const n = parseFloat(String(w).replace(/px$/i, ''));
        return sum + (Number.isNaN(n) ? defaultColumnWidth(col) : n);
    }, 0),
);

/** header / body / summary ? cung t?ng px (colgroup); không dung width:100% tren body (l?ch scrollbar gutter) */
const tableStyle = computed(() => {
    const w = tableWidthPx.value;
    const px = {
        width: `${w}px`,
        minWidth: `${w}px`,
        maxWidth: `${w}px`,
    };
    if (props.isHeader) {
        return {
            ...px,
            height: `${props.headerHeight ?? HEADER_HEIGHT}px`,
        };
    }
    return px;
});

const rowId = (row: Record<string, any>) => row[props.grid.primaryKey.value];

const hasCellError = (row: Record<string, any>, col: TGridColumn) =>

    props.grid.errors.value.some((e) => e.columnKey === col.key && e.id === rowId(row));

const isCellSelected = (rowIndex: number, col: TGridColumn) =>

    props.grid.selection.isCellSelected(rowIndex, col.key);

const rowHeightPx = computed(() => props.grid.rowHeightPx.value);

/** header td shared styles (for template) */
const headerTdStyle = computed(() => ({
    height: '100%',
}));

const headerCellStyle = (col: TGridColumn) => ({
    ...headerTdStyle.value,
    ...(col.key ? props.grid.cellFormatter?.getHeaderStyle(col.key) ?? {} : {}),
});

const mergeSourceRows = computed(() => props.rows ?? props.displayRows?.map((d) => d.row) ?? []);

const bodyMergeMap = computed(() =>
    props.grid.cellMerging?.buildMergeMap(mergeSourceRows.value, leafColumns.value) ?? {},
);

const bodyRows = computed(() => {
    if (props.displayRows?.length) return props.displayRows;
    return (props.rows ?? []).map((row, index) => ({row, index}));
});

const topSpacerPx = computed(() => props.grid.bodyScrollMeta.value.topSpacerPx);

const bottomSpacerPx = computed(() => props.grid.bodyScrollMeta.value.bottomSpacerPx);

const hideZeroActive = computed(() => props.grid.hideZeroActive.value);

const columnMovingEnabled = computed(
    () => props.paneClass === 'mgrid-free' && props.grid.columnMoving.movingEnabled(),
);

const onHeaderDragStart = (col: TGridColumn, e: DragEvent) => {
    if (!col.key || !columnMovingEnabled.value) return;
    props.grid.columnMoving.onHeaderDragStart(col.key, e);
};

const onHeaderDragOver = (e: DragEvent) => {
    if (!columnMovingEnabled.value) return;
    props.grid.columnMoving.onHeaderDragOver(e);
};

const onHeaderDrop = (col: TGridColumn, e: DragEvent) => {
    if (!col.key || !columnMovingEnabled.value) return;
    props.grid.columnMoving.onHeaderDrop(col.key, props.grid.flatFreeColumnKeys());
};

const onHeaderDragEnd = () => {
    props.grid.columnMoving.onHeaderDragEnd();
};

const cellTooltipText = (row: Record<string, any>, col: TGridColumn) => {
    const rid = rowId(row);
    const errMsg = props.grid.getCellErrorMessage(rid, col.key);
    if (errMsg && props.grid.tooltip.showErrorTooltip.value) return errMsg;
    return props.grid.getCellTooltipText(row, col);
};

const onTooltipEnter = (text: string, anchor: HTMLElement) => {
    props.grid.tooltip?.onCellMouseEnter(text, anchor);
};

const onTooltipLeave = () => {
    props.grid.tooltip?.onCellMouseLeave();
};

/** flt.setupFilter ? mfilter + flt-* on header td */

const headerCellClass = (col: TGridColumn) => {

    if (!col.key || col.group?.length) return {};

    const classes: Record<string, boolean> = {};

    for (const cls of props.grid.cellFormatter?.getHeaderClass(col.key) ?? []) {
        classes[cls] = true;
    }

    if (props.grid.filteringFeature.value && props.grid.isFilterable(col.key)) {

        classes.mfilter = true;

        classes[props.grid.getHeaderFilterIconClass(col.key)] = true;

    }

    if (col.checkbox) classes['mgrid-checkbox-cell'] = true;

    return classes;

};

const sortIconClass = (key: string) => {
    /* Filtering ï¿½Lï¿½ï¿½ï¿½ï¿½ ? sort ï¿½ï¿½ filter popup ï¿½oï¿½R ï¿½E inline icon ï¿½È‚ï¿½ */
    if (props.grid.filteringFeature.value) return '';
    return props.grid.sortIconClass(key);
};

const onHeaderClick = (col: TGridColumn, e: MouseEvent) => {

    if (!col.key || col.group?.length) return;

    const anchor = e.currentTarget as HTMLElement;

    props.grid.onHeaderClick(col, e, anchor);

};

const onCellSelect = (rowIndex: number, row: Record<string, any>, col: TGridColumn, e: MouseEvent) => {

    props.grid.handleCellSelect(rowIndex, rowId(row), col.key, columnKeys.value, e);

};

const onCellDoubleClick = (rowIndex: number, row: Record<string, any>, col: TGridColumn, e: MouseEvent) => {

    props.grid.handleCellDoubleClick(rowIndex, rowId(row), col.key, columnKeys.value, e);

};

const onCellChange = (row: Record<string, unknown>, col: TGridColumn, value: unknown) => {

    props.grid.updateCell(rowId(row), col.key, value);

};

const onCellCommit = (value: unknown) => {

    props.grid.commitEdit(value);

};

const onHeaderCheckboxChange = (col: TGridColumn, checked: boolean) => {

    if (!col.key) return;

    if (checked) props.grid.checkAll(col.key);

    else props.grid.uncheckAll(col.key);

};
</script>

<template>

    <!-- tgrid.ts GroupHeaderPainter / ConcurrentPainter ? table + tbody -->

    <table :class="tableClass" :style="tableStyle">

        <colgroup>

            <col v-for="col in leafColumns" :key="col.key" :style="{ width: colWidth(col) }"/>

        </colgroup>

        <tbody v-if="isHeader">

        <tr v-for="lvl in levelKeys" :key="lvl">

            <td

                v-for="col in headerLevels[lvl]"

                :key="`${lvl}-${col.key}-${col.headerText}`"

                :class="headerCellClass(col)"

                :colspan="col.colspan"

                :draggable="columnMovingEnabled && !!col.key && !col.group?.length"

                :rowspan="col.rowspan"

                :style="headerCellStyle(col)"

                @click="onHeaderClick(col, $event)"

                @dragend="onHeaderDragEnd"

                @dragover="onHeaderDragOver"

                @dragstart="onHeaderDragStart(col, $event)"

                @drop.prevent="onHeaderDrop(col, $event)"

            >

                <NtsCheckbox

                    v-if="col.checkbox && col.key"

                    :enable="!grid.isHeaderCheckboxDisabled(col.key)"

                    :model-value="grid.isHeaderChecked(col.key)"

                    variant="grid"

                    @mousedown.stop

                    @update:model-value="onHeaderCheckboxChange(col, $event === true)"

                />

                <template v-else>

                    <span class="mgrid-header-cell-inner">
                        <span class="mgrid-header-text">{{ col.headerText ?? col.key }}</span>
                        <span
                            v-if="col.key && sortIconClass(col.key)"
                            :class="sortIconClass(col.key)"
                            class="mg-icon"
                        />
                    </span>

                </template>

            </td>

        </tr>

        </tbody>

        <tbody v-else-if="bodyRows.length">

        <tr v-if="topSpacerPx > 0" aria-hidden="true" class="mgrid-top-space">

            <td :colspan="leafColumns.length" :style="{ height: `${topSpacerPx}px` }"/>

        </tr>

        <tr

            v-for="item in bodyRows"

            :key="String(rowId(item.row) ?? item.index)"

            :style="{
                height: `${rowHeightPx}px`,
                minHeight: `${rowHeightPx}px`,
                maxHeight: `${rowHeightPx}px`,
            }"

        >

            <TGridCell

                v-for="col in leafColumns"

                v-show="!bodyMergeMap[item.index]?.[col.key]?.skip"

                :key="col.key"

                :background-classes="grid.cellFormatter?.getCellBackgroundClasses(rowId(item.row), col.key) ?? []"

                :background-style="grid.cellFormatter?.getCellBackgroundStyle(rowId(item.row), col.key) ?? {}"

                :colspan="bodyMergeMap[item.index]?.[col.key]?.colspan ?? 1"

                :column="col"

                :control-def="grid.getControlDef(grid.getControlName(col, item.row))"

                :control-name="grid.getControlName(col, item.row)"

                :disabled="grid.isCellDisabled(rowId(item.row), col.key)"

                :editing="grid.editing.isEditing(rowId(item.row), col.key)"

                :error="hasCellError(item.row, col)"

                :hide-zero="hideZeroActive"

                :merge-classes="bodyMergeMap[item.index]?.[col.key]?.classes ?? []"

                :row="item.row"

                :row-id="rowId(item.row)"

                :row-index="item.index"

                :rowspan="bodyMergeMap[item.index]?.[col.key]?.rowspan ?? 1"

                :selected="isCellSelected(item.index, col)"

                :state-classes="grid.getCellStateClasses(rowId(item.row), col.key)"

                :text-classes="grid.cellFormatter?.getCellTextClasses(rowId(item.row), col.key) ?? []"

                :text-style="grid.cellFormatter?.getCellTextStyle(rowId(item.row), col.key) ?? {}"

                :tooltip-enabled="grid.tooltip.tooltipEnabled.value"

                :tooltip-text="cellTooltipText(item.row, col)"

                :value="grid.getCellValue(item.row, col)"

                @change="onCellChange(item.row, col, $event)"

                @commit="onCellCommit"

                @dblselect="onCellDoubleClick(item.index, item.row, col, $event)"
                @select="onCellSelect(item.index, item.row, col, $event)"

                @delete-row="grid.removeRow($event)"

                @tooltip-enter="onTooltipEnter"

                @tooltip-leave="onTooltipLeave"

            />

        </tr>

        <tr v-if="bottomSpacerPx > 0" aria-hidden="true" class="mgrid-bottom-space">

            <td :colspan="leafColumns.length" :style="{ height: `${bottomSpacerPx}px` }"/>

        </tr>

        </tbody>

    </table>

</template>

