<script lang="ts" setup>
import {computed} from 'vue';
import {calcColumnsWidth} from './grid-layout';
import type {TGridColumn} from './types';
import type {TGridTemplateApi} from './useTGrid';

const props = defineProps<{
    grid: TGridTemplateApi;
    columns: TGridColumn[];
    paneClass: 'mgrid-fixed' | 'mgrid-free';
    headerHeight: number;
}>();

const lineClass = computed(() =>
    props.paneClass === 'mgrid-fixed' ? 'mgrid-fixed-line' : 'mgrid-line',
);

const paneWidthPx = computed(() => {
    const cols = props.columns.map((c) => ({
        ...c,
        width: props.grid.columnResize.getEffectiveWidth(c),
    }));
    return calcColumnsWidth(cols);
});

const positions = computed(() => {
    if (!props.grid.columnResize.enabled()) return [];
    return props.grid.columnResize.lineLefts(props.columns);
});

const isFixedPane = computed(() => props.paneClass === 'mgrid-fixed');
const sheetKey = computed(() => (isFixedPane.value ? 'reparer' : props.grid.currentSheet.value));

function onLineDown(columnKey: string, e: MouseEvent) {
    e.preventDefault();
    e.stopPropagation();
    const col = props.columns.find((c) => c.key === columnKey);
    if (!col) return;
    const w = props.grid.columnResize.getEffectiveWidth(col);
    props.grid.columnResize.startDrag(columnKey, e.clientX, w, sheetKey.value);

    const onMove = (ev: MouseEvent) => props.grid.columnResize.onDragMove(ev.clientX);
    const onUp = () => {
        props.grid.columnResize.endDrag();
        window.removeEventListener('mousemove', onMove);
        window.removeEventListener('mouseup', onUp);
    };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseup', onUp);
}
</script>

<template>
    <!-- kt.ColumnAdjuster.handle â€Eagency before table, height 0legacy equivalent -->
    <div
        v-if="grid.columnResize.enabled()"
        :style="{
            position: 'relative',
            width: `${paneWidthPx}px`,
            height: '0',
            overflow: 'visible',
        }"
        class="mgrid-agency"
    >
        <div
            v-for="(left, i) in positions"
            :key="columns[i]?.key ?? i"
            :class="lineClass"
            :style="{
                position: 'absolute',
                top: '0',
                left: `${left}px`,
                height: `${headerHeight}px`,
            }"
            @mousedown="onLineDown(columns[i].key, $event)"
        />
    </div>
</template>
