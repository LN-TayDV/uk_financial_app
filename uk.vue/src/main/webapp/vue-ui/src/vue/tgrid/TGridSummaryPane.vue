<script lang="ts" setup>
import {computed} from 'vue';
import type {TGridColumn} from './types';
import type {TGridTemplateApi} from './useTGrid';
import {flattenColumns} from './synthesize-headers';
import {defaultColumnWidth} from './constants';

const props = defineProps<{
    columns: TGridColumn[];
    summary: Record<string, string | number>;
    rowHeight?: number;
    grid?: TGridTemplateApi;
}>();

const leafColumns = computed(() => flattenColumns(props.columns));

/** DÃ²ng tá»•ng cÄƒn theo cÃ¹ng quy táº¯c vá»›i cell dá»¯ liá»‡u â€” sá»‘ cÄƒn pháº£i, cÃ²n láº¡i cÄƒn giá»¯a */
const summaryCellClass = (col: TGridColumn) => (col.dataType === 'number' ? 'halign-right' : 'halign-center');

const colWidth = (col: TGridColumn) => {
    const w = props.grid?.columnResize?.enabled?.()
        ? props.grid.columnResize.getEffectiveWidth(col)
        : col.width;
    if (w == null) return `${defaultColumnWidth(col)}px`;
    return typeof w === 'number' ? `${w}px` : w;
};

/** header/body same astotal column width px */
const tableWidthPx = computed(() =>
    leafColumns.value.reduce((sum, col) => {
        const w = props.grid?.columnResize?.enabled?.()
            ? props.grid.columnResize.getEffectiveWidth(col)
            : col.width;
        if (w == null) return sum + defaultColumnWidth(col);
        if (typeof w === 'number') return sum + w;
        const n = parseFloat(String(w).replace(/px$/i, ''));
        return sum + (Number.isNaN(n) ? defaultColumnWidth(col) : n);
    }, 0),
);

const tableStyle = computed(() => ({
    width: `${tableWidthPx.value}px`,
    minWidth: `${tableWidthPx.value}px`,
    maxWidth: `${tableWidthPx.value}px`,
}));

</script>

<template>
    <!-- mgrid-fixed-summaries / mgrid-free-summaries inner tabletgrid.ts start() â€Etd uses _prtCell only, no classes -->
    <table :style="tableStyle">
        <colgroup>
            <col v-for="col in leafColumns" :key="col.key" :style="{ width: colWidth(col) }"/>
        </colgroup>
        <tbody>
        <tr :style="{ height: `${rowHeight ?? 27}px` }">
            <td v-for="col in leafColumns" :key="'s-' + col.key" :class="summaryCellClass(col)">
                {{ summary[col.key] ?? '' }}
            </td>
        </tr>
        </tbody>
    </table>
</template>
