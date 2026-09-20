<script lang="ts" setup>
/**

 * treegrid-ko-ext ntsTreeGridView ? nts-treegridview + formatColumns checkbox + chi?u cao hang 30px

 */

import {computed, nextTick, ref, watch} from 'vue';

import NtsCheckbox from '../forms/NtsCheckbox.vue';

import type {GridColumn} from '../../grid/grid-types';
import {resolveGridScrollGutterPx} from '../../grid/grid-constants';

import {randomId} from '../../../util/browser';
import {viLocale} from '@/locale/vi';

import {TREE_GRID_HEADER_HEIGHT, TREE_INDENT_PX} from './tree-constants';
import {collectTreeWidthRows, computeTreeColumnContentLength, treeColumnWidthFromLength,} from './tree-measure';
import {resolveGttShellHeightPx, resolveGttShellWidthStyle} from '../../grid/gtt-shell-size';

import {createTreeGridApi} from './tree-grid-api';
import {useIgGridHeaderScrollSync} from '../../grid/useIgGridHeaderScrollSync';
import OverflowTooltipHost from '../../shared/OverflowTooltipHost.vue';
import {useOverflowTooltip} from '../../shared/useOverflowTooltip';

import {flattenTreeRows, type TreeFlatRow} from './tree-grid-flatten';
import {
    applyParentComputeUp,
    buildExpandedIdsFromDepth,
    findTreeNode,
    formatTreeGridColumns,
    isCheckboxColumn,
    propagateCheckboxDown,
    setTreeCellValue,
    type TreeGridFormatColumnInput,
} from './tree-grid-format-columns';

defineOptions({name: 'NtsTreeGridView'});

type TreeGridColumn = GridColumn & TreeGridFormatColumnInput;

const props = withDefaults(
    defineProps<{

        dataSource?: Record<string, any>[];

        columns?: TreeGridColumn[];

        primaryKey?: string;

        childDataKey?: string;

        modelValue?: any;

        height?: number;

        width?: number | string;

        /** KO rows ? chi?u cao = rows ï¿½~ 30 + header 30 */

        rows?: number;

        initialExpandDepth?: number;

        /** ï¿½È—ï¿½ï¿½Zï¿½ï¿½ hover tooltip */
        enableTooltip?: boolean;

    }>(),

    {dataSource: () => [], childDataKey: 'children', initialExpandDepth: 0, enableTooltip: true},
);

const emit = defineEmits<{

    'update:modelValue': [value: any];

    'update:dataSource': [rows: Record<string, any>[]];

    checkboxChanging: [payload: { value: boolean; rowId: any; column: string }];

}>();

const pk = () => props.primaryKey ?? 'code';

const ck = () => props.childDataKey;

const gridUniq = randomId();

const rootRef = ref<any>(null);

const dataOverride = ref<Record<string, any>[] | null>(null);

const disabledIds = ref(new Set<any>());

const formattedCols = ref(formatTreeGridColumns(props.columns ?? [{
    key: 'name',
    header: viLocale.common.name
}], gridUniq));

watch(
    () => props.columns,

    (v) => {

        formattedCols.value = formatTreeGridColumns(v ?? [], gridUniq);

    },

    {deep: true},
);

const effectiveDataSource = computed(() => dataOverride.value ?? props.dataSource ?? []);

const expandedIds = ref(new Set<any>());

const resetExpandedFromDepth = () => {
    expandedIds.value = buildExpandedIdsFromDepth(
        props.dataSource ?? [],
        props.childDataKey,
        pk(),
        props.initialExpandDepth ?? 0,
    );
};

watch(
    () => props.dataSource,
    () => {
        dataOverride.value = null;
        resetExpandedFromDepth();
    },
    {immediate: true},
);

watch(
    () => props.initialExpandDepth,
    () => resetExpandedFromDepth(),
);

type FlatRow = TreeFlatRow;

const flatRows = computed(() =>
    flattenTreeRows(effectiveDataSource.value ?? [], {
        primaryKey: pk(),
        childDataKey: props.childDataKey,
        expandedIds: expandedIds.value,
    }),
);

const commitSource = (source: Record<string, any>[]) => {

    dataOverride.value = [...source];

    emit('update:dataSource', source as any);

};

const onCheckboxChange = (row: FlatRow, col: TreeGridColumn, checked: boolean) => {

    if (disabledIds.value.has(row._id)) return;

    const source = JSON.parse(JSON.stringify(effectiveDataSource.value)) as Record<string, any>[];

    setTreeCellValue(source, row._id, col.key, checked, pk(), ck());

    if (col._parentCompute !== false) {

        const node = findTreeNode(source, row._id, pk(), ck());

        if (node) {

            propagateCheckboxDown(
                node[ck()] as Record<string, any>[] | undefined,

                col.key,

                checked,

                ck(),
            );

        }

        applyParentComputeUp(source, row._id, col.key, pk(), ck());

    }

    commitSource(source);

    emit('checkboxChanging', {value: checked, rowId: row._id, column: col.key} as any);

    rootRef.value?.dispatchEvent(new CustomEvent('cellChanging'));

};

const treeGridApi = createTreeGridApi({

    getDataSource: () => JSON.parse(JSON.stringify(effectiveDataSource.value)) as Record<string, any>[],

    setDataSource: (rows) => commitSource(rows),

    getSelected: () => props.modelValue,

    setSelected: (id) => emit('update:modelValue', id as any),

    valueKey: pk,

    expandedIds,

});

function formatColumns(columns: TreeGridFormatColumnInput[], _features?: any) {

    formattedCols.value = formatTreeGridColumns(columns, gridUniq);

    return formattedCols.value;

}

function disableRows(rowIds: any): void {

    const ids = Array.isArray(rowIds) ? rowIds : rowIds == null ? [] : [rowIds];

    const next = new Set(disabledIds.value);

    ids.forEach((id) => next.add(id));

    disabledIds.value = next;

}

function enableRows(rowIds: any): void {

    const ids = Array.isArray(rowIds) ? rowIds : rowIds == null ? [] : [rowIds];

    const next = new Set(disabledIds.value);

    ids.forEach((id) => next.delete(id));

    disabledIds.value = next;

}

function ntsTreeView(action: string, param?: any, param2?: any): any {

    switch (action) {

        case 'formatColumns':

            return formatColumns(param as TreeGridFormatColumnInput[], param2);

        case 'disableRows':

            disableRows(param);

            return undefined;

        case 'enableRows':

            enableRows(param);

            return undefined;

        case 'getSelected':

            return props.modelValue;

        case 'setSelected':

            emit('update:modelValue', param as any);

            return undefined;

        default:

            return undefined;

    }

}

defineExpose({...treeGridApi, formatColumns, disableRows, enableRows, ntsTreeView});

const cols = computed(() => formattedCols.value);

const treeGridHeight = computed(() =>
    resolveGttShellHeightPx({
        height: props.height,
        rows: props.rows,
        includeHeader: true,
    }),
);

/** ï¿½ï¿½ ? TreeGrid / igTree ï¿½ï¿½ï¿½Êilength ï¿½~ 15 + padï¿½j */
const treeColContentLength = (col: TreeGridColumn, colIndex: number): number => {
    if (col.length != null && col.length > 0) {
        return col.length;
    }
    const headerText = String(col.header ?? col.headerText ?? col.key ?? '');
    if (colIndex !== 0) {
        let maxLen = Math.max(headerText.length, 10);
        for (const row of flatRows.value) {
            maxLen = Math.max(maxLen, String(row[col.key] ?? '').length);
        }
        return maxLen;
    }
    const rows = collectTreeWidthRows(effectiveDataSource.value ?? [], col.key, ck());
    return computeTreeColumnContentLength(rows, headerText);
};

/** ï¿½ñ•iï¿½Rï¿½ï¿½ï¿½eï¿½ï¿½ï¿½cï¿½Ì‚Ýj? ï¿½Xï¿½Nï¿½ï¿½ï¿½[ï¿½ï¿½ï¿½]ï¿½ï¿½ï¿½ÍŠOï¿½gï¿½ï¿½ï¿½É‰ï¿½ï¿½Z */
const treeColContentWidthPx = (col: TreeGridColumn, colIndex: number): number => {
    if (isCheckboxColumn(col)) {
        return typeof col.width === 'number' ? col.width : 60;
    }
    if (col.width != null) {
        const w = typeof col.width === 'number' ? col.width : parseInt(String(col.width), 10);
        if (Number.isFinite(w)) return w;
    }
    const len = col.length ?? treeColContentLength(col, colIndex);
    return treeColumnWidthFromLength(len, false);
};

/** ï¿½ñ•ï¿½ï¿½vï¿½iï¿½Rï¿½ï¿½ï¿½eï¿½ï¿½ï¿½cï¿½Ì‚Ýj? props.width ï¿½Å‚ï¿½ï¿½ï¿½ px ï¿½ÍˆÛŽï¿½ */
const gridColumnsWidthPx = computed((): number | null => {
    let w = 0;
    cols.value.forEach((col, i) => {
        w += treeColContentWidthPx(col, i);
    });
    return w > 0 ? w : null;
});

const parseShellWidthProp = (width: number | string | undefined): number | undefined => {
    if (width == null || width === '') return undefined;
    if (typeof width === 'number') return width > 0 ? width : undefined;
    const n = parseInt(String(width).trim(), 10);
    return Number.isFinite(n) && n > 0 ? n : undefined;
};

/** ï¿½Oï¿½gï¿½ï¿½ ? ï¿½ï¿½ï¿½ï¿½ width ï¿½Dï¿½ï¿½Aï¿½È‚ï¿½ï¿½ï¿½Î—ñ‡Œvï¿½{ï¿½Xï¿½Nï¿½ï¿½ï¿½[ï¿½ï¿½ï¿½Kï¿½^ï¿½[ */
const shellContentWidthPx = computed((): number | null => {
    const explicit = parseShellWidthProp(props.width);
    if (explicit != null) return explicit;
    const columnsW = gridColumnsWidthPx.value;
    if (columnsW == null) return null;
    let w = columnsW;
    if (treeGridHeight.value != null) {
        w += resolveGridScrollGutterPx();
    }
    return w;
});

const hasLockedShellWidth = computed(
    () =>
        parseShellWidthProp(props.width) != null
        || shellContentWidthPx.value != null,
);

const treeColWidthStyle = (col: TreeGridColumn, colIndex: number) => {
    return {width: `${treeColContentWidthPx(col, colIndex)}px`};
};

/** ï¿½eï¿½[ï¿½uï¿½ï¿½ï¿½ï¿½ ? % ï¿½Å‚Í‚È‚ï¿½ px ï¿½Å’ï¿½iï¿½e card ï¿½ÖLï¿½Ñ‚È‚ï¿½ï¿½j */
const gridTableStyle = computed((): Record<string, string> => {
    const w = gridColumnsWidthPx.value;
    if (w == null) return {};
    const px = `${w}px`;
    return {width: px, minWidth: px, maxWidth: px};
});

/** ï¿½wï¿½bï¿½_ï¿½[ï¿½eï¿½[ï¿½uï¿½ï¿½ ? ï¿½ñ•‚Ì‚Ýiï¿½Kï¿½^ï¿½[ï¿½ï¿½ ::afterï¿½j */
const headerTableStyle = computed((): Record<string, string> => {
    return gridTableStyle.value;
});

const shellStyle = computed(() => {
    const style: Record<string, string> = {
        alignSelf: 'flex-start',
    };
    if (parseShellWidthProp(props.width) != null) {
        Object.assign(style, resolveGttShellWidthStyle(props.width));
        style.flex = '0 0 auto';
        const columnsW = gridColumnsWidthPx.value;
        if (columnsW != null) {
            style['--gtt-treegrid-columns-width'] = `${columnsW}px`;
        }
        style['--gtt-treegrid-shell-width'] = typeof props.width === 'number' ? `${props.width}px` : String(props.width);
    } else if (shellContentWidthPx.value != null) {
        const shellPx = `${shellContentWidthPx.value}px`;
        const columnsPx = `${gridColumnsWidthPx.value}px`;
        Object.assign(style, resolveGttShellWidthStyle(shellContentWidthPx.value));
        style.flex = '0 0 auto';
        /* SCSS ï¿½ï¿½ % ï¿½ï¿½ï¿½ï¿½ px ï¿½É’uï¿½ï¿½ ? ï¿½e card ï¿½ÖLï¿½Ñ‚È‚ï¿½ */
        style['--gtt-treegrid-shell-width'] = shellPx;
        style['--gtt-treegrid-columns-width'] = columnsPx;
    }
    const h = treeGridHeight.value;
    if (h != null) {
        style.height = `${h}px`;
        /* ï¿½Oï¿½gï¿½ÍƒXï¿½Nï¿½ï¿½ï¿½[ï¿½ï¿½ï¿½ï¿½ï¿½È‚ï¿½ ? ï¿½Xï¿½Nï¿½ï¿½ï¿½[ï¿½ï¿½ï¿½oï¿½[ï¿½Íƒfï¿½[ï¿½^ï¿½Ìˆï¿½Ì‚ï¿½ */
        style.overflow = 'hidden';
    }
    return style;
});

/** ï¿½wï¿½bï¿½_ï¿½[ï¿½Å’ï¿½ ? GridList ï¿½ï¿½ï¿½^ï¿½iï¿½fï¿½[ï¿½^ï¿½Ìˆï¿½ÉŒÅ’è‚ï¿½ï¿½ï¿½Aï¿½Xï¿½Nï¿½ï¿½ï¿½[ï¿½ï¿½ï¿½oï¿½[ï¿½Íƒwï¿½bï¿½_ï¿½[ï¿½ï¿½ï¿½Ì‚Ýj */
const treeGridScrollStyle = computed((): Record<string, string> => {
    const total = treeGridHeight.value;
    const style: Record<string, string> = {
        overflowX: 'hidden',
        overflowY: total != null ? 'scroll' : 'auto',
    };
    if (parseShellWidthProp(props.width) == null && shellContentWidthPx.value != null) {
        const shellPx = `${shellContentWidthPx.value}px`;
        style.width = shellPx;
        style.minWidth = shellPx;
        style.maxWidth = shellPx;
    }
    if (total != null) {
        style.height = `${Math.max(0, total - TREE_GRID_HEADER_HEIGHT)}px`;
    } else {
        style.flex = '1 1 auto';
        style.minHeight = '0';
        style.height = '100%';
    }
    return style;
});

useIgGridHeaderScrollSync(rootRef, () => true, [flatRows, treeGridHeight]);

const cellText = (row: FlatRow, key: string) => {

    const firstKey = cols.value[0]?.key;

    if (key === firstKey) return String(row[key] ?? '');

    return row[key];

};

const isExpanded = (row: FlatRow) => expandedIds.value.has(row._id);

const toggle = (row: FlatRow, e: Event) => {

    e.stopPropagation();

    if (!row._hasChildren) return;

    const next = new Set(expandedIds.value);

    if (next.has(row._id)) next.delete(row._id);

    else next.add(row._id);

    expandedIds.value = next;

};

const isRowDisabled = (row: FlatRow) => disabledIds.value.has(row._id);

const checkboxChecked = (row: FlatRow, key: string) => Boolean(row[key]);

const checkboxColStyle = (col: TreeGridFormatColumnInput) => {
    if (!isCheckboxColumn(col)) return undefined;
    const w = typeof col.width === 'number' ? col.width : 60;
    return {width: `${w}px`, minWidth: `${w}px`, maxWidth: `${w}px`};
};

const onRowClick = (row: FlatRow, e: MouseEvent) => {
    const target = e.target as HTMLElement | null;
    if (target?.closest('.tree-checkbox-cell, label.ntsCheckBox, .tree-expander')) return;
    emit('update:modelValue', row[pk()] as any);
};

const isRowSelected = (row: FlatRow) => props.modelValue === row[pk()];

const {state: cellTooltipState, rebind: rebindCellTooltip} = useOverflowTooltip(rootRef, {
    resolveCell: (el) => {
        const td = el.closest('td') as HTMLElement | null;
        if (!td || td.classList.contains('tree-checkbox-col')) return null;
        return td;
    },
    boundsSelectors: ['.nts-treegridview.nts-tree-grid-view', '.nts-treegridview'],
    enabled: () => props.enableTooltip,
});

watch(flatRows, () => {
    nextTick(() => rebindCellTooltip());
});
</script>


<template>

    <div
        ref="rootRef"
        :class="[
            'nts-treegridview',
            'nts-tree-grid-view',
            'ui-igtreegrid',
            {'gtt-treegrid-has-width': hasLockedShellWidth},
        ]"
        :style="shellStyle"
        tabindex="-1"
    >
        <table :style="headerTableStyle" class="ui-iggrid-headertable ui-iggrid-table">
            <colgroup>
                <col
                    v-for="(col, ci) in cols"
                    :key="`hc-${col.key}`"
                    :style="treeColWidthStyle(col, ci)"
                />
            </colgroup>
            <thead>
            <tr class="ui-iggrid-headerrow">
                <th
                    v-for="col in cols"
                    :key="`h-${col.key}`"
                    :class="{
                        'tree-checkbox-col': isCheckboxColumn(col),
                        'ui-iggrid-header': true,
                        'ui-widget-header': true,
                    }"
                    :style="checkboxColStyle(col)"
                >
                    <span class="ui-iggrid-headertext">{{ col.header ?? col.headerText ?? col.key }}</span>
                </th>
            </tr>
            </thead>
        </table>

        <div :style="treeGridScrollStyle" class="ui-iggrid-scrolldiv">
            <table :style="gridTableStyle" class="ui-iggrid-table">
                <colgroup>
                    <col
                        v-for="(col, ci) in cols"
                        :key="`bc-${col.key}`"
                        :style="treeColWidthStyle(col, ci)"
                    />
                </colgroup>
                <tbody class="ui-iggrid-tablebody">

                <tr

                    v-for="(row, ri) in flatRows"

                    :key="String(row[pk()] ?? ri)"

                    :aria-selected="isRowSelected(row) ? 'true' : 'false'"

                    :class="{ 'row-disabled': isRowDisabled(row) }"

                    class="ui-iggrid-record"

                    @click="onRowClick(row, $event)"

                >

                    <td

                        v-for="(col, ci) in cols"

                        :key="col.key"

                        :class="{

                        'tree-cell': ci === 0,

                        'tree-checkbox-col': isCheckboxColumn(col),

                        'ui-iggrid-selectedcell': isRowSelected(row),

                        'ui-state-active': isRowSelected(row),

                    }"

                        :style="checkboxColStyle(col)"

                    >

                        <template v-if="isCheckboxColumn(col)">

                            <div

                                :class="[`${col._controlPrefix}-${row._id}`, 'tree-checkbox-cell']"

                                @click.stop

                            >

                                <NtsCheckbox

                                    :enable="!isRowDisabled(row)"

                                    :model-value="checkboxChecked(row, col.key)"

                                    variant="grid"

                                    @update:model-value="onCheckboxChange(row, col as TreeGridColumn, Boolean($event))"

                                />

                            </div>

                        </template>

                        <template v-else-if="ci === 0">

                        <span :style="{ paddingLeft: `${row._depth * TREE_INDENT_PX}px` }"
                              class="tree-cell-content text-limited">

                            <button
                                v-if="row._hasChildren"
                                :aria-expanded="isExpanded(row) ? 'true' : 'false'"
                                class="tree-expander"
                                type="button"
                                @click="toggle(row, $event)"
                            />
                            <span v-else class="tree-expander-empty"/>

                            <span class="tree-text">{{ cellText(row, col.key) }}</span>

                        </span>

                        </template>

                        <template v-else>

                            <span class="text-limited">{{ cellText(row, col.key) }}</span>

                        </template>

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

