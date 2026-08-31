<script lang="ts" setup>
/**
 * ntsGrid  Etriển khai Vue (engine NtsTGrid, tương đương base.web ntsgrid-jquery-ext)
 * Khi chưa định nghĩa ntsControls dùng igGrid passthrough (NtsGridList)
 */
import {computed, onBeforeUnmount, reactive, ref, watch} from 'vue';
import {dispatchNtsGridVueAction, toTGridOptions} from '../tgrid/adapter';
import type {NtsGridOptions, NtsGridVueApi} from '../tgrid/adapter/types';
import type {NtsTGridExpose} from '../tgrid/api/tGridApi';
import NtsTGrid from '../tgrid/NtsTGrid.vue';
import NtsGridList from './NtsGridList.vue';
import type {GridListModelValue} from './grid-types';
import type {NtsGridListExpose} from './grid-list-api';
import {isSelectionMultiple, mapColumnsToGridList} from './grid-column-map';
import {createGridPassthroughApi} from './grid-passthrough-api';

defineOptions({name: 'NtsGrid'});

const props = defineProps<{
    options: NtsGridOptions;
}>();

const emit = defineEmits<{
    selectionChange: [value: GridListModelValue];
}>();

/** Kiểu defineExpose  EInstanceType<typeof NtsTGrid> IDE không resolve được */
const gridRef = ref<NtsTGridExpose | null>(null);
const gridListRef = ref<NtsGridListExpose | null>(null);

const isPassthrough = computed(() => props.options.ntsControls === undefined);
const tgridOptions = computed(() => toTGridOptions(props.options));

const passthroughState = reactive({
    dataSource: [...(props.options.dataSource ?? [])] as Record<string, unknown>[],
    modelValue: undefined as GridListModelValue | undefined,
    multiple: isSelectionMultiple([
        ...(props.options.features ?? []),
        ...(props.options.ntsFeatures ?? []),
    ]),
});

watch(
    () => passthroughState.modelValue,
    (v) => {
        if (isPassthrough.value) {
            emit('selectionChange', v as any);
        }
    },
);

watch(
    () => props.options.dataSource,
    (v) => {
        passthroughState.dataSource = [...(v ?? [])];
    },
    {deep: true},
);

const passthroughColumns = computed(() => mapColumnsToGridList(props.options.columns ?? []));
const passthroughGridId = computed(
    () => props.options.gridId ?? (props.options as { id?: string }).id,
);

const passthroughApi = createGridPassthroughApi({
    getOptions: () => props.options,
    getDataSource: () => [...passthroughState.dataSource],
    setDataSource: (rows) => {
        passthroughState.dataSource = [...rows];
    },
    getSelected: () => passthroughState.modelValue,
    setSelected: (id) => {
        passthroughState.modelValue = id;
    },
    getMultiple: () => passthroughState.multiple,
    setMultiple: (v) => {
        passthroughState.multiple = v;
    },
    getOuterElement: () => (gridListRef.value as any)?.getOuterElement() ?? null,
    gridListApi: () => gridListRef.value,
});

function tGrid(): NtsTGridExpose | null {
    return gridRef.value;
}

function updateRow(rowId: unknown, object: Record<string, unknown>): void {
    const api = tGrid();
    if (!api) return;
    Object.entries(object).forEach(([key, value]) => {
        api.updateCell(rowId, key, value);
    });
}

function clearRowStates(rowIds: unknown[]): void {
    tGrid()?.clearState?.(rowIds);
}

function destroy(): void {
    tGrid()?.destroy?.();
}

const vueApi: NtsGridVueApi = {
    updateRow,
    setState: (id, key, states) => tGrid()?.setState?.(id, key, states),
    errors: (allPages) => tGrid()?.errors(allPages) ?? [],
    updatedCells: (allSheets) => tGrid()?.updatedCells(allSheets) ?? [],
    enableNtsControlAt: (id, key) => tGrid()?.enableNtsControlAt?.(id, key),
    disableNtsControlAt: (id, key) => tGrid()?.disableNtsControlAt?.(id, key),
    enableNtsControls: (key, type, header) => tGrid()?.enableNtsControls?.(key, type, header),
    disableNtsControls: (key, type, header) => tGrid()?.disableNtsControls?.(key, type, header),
    checkAll: (key) => tGrid()?.checkAll?.(key),
    uncheckAll: (key) => tGrid()?.uncheckAll?.(key),
    clearRowStates,
    selectedSheet: () => tGrid()?.selectedSheet() ?? '',
    directEnter: (to) => {
        if (to !== undefined) {
            tGrid()?.directEnter?.(to);
        }
    },
    setHeaderText: (key, text, group) => tGrid()?.setHeaderText?.(key, text, group),
    resetOrigDataSource: (ds) => tGrid()?.resetOrigDataSource?.(ds),
    destroy,
};

/** $.fn.ntsGrid('action')  EhềEtrợ cả passthrough / TGrid */
function ntsGrid(method: string, ...params: unknown[]): unknown {
    if (isPassthrough.value) {
        if (method === 'getSelected') {
            return passthroughState.modelValue;
        }
        return undefined;
    }
    return dispatchNtsGridVueAction(vueApi, method, params);
}

defineExpose({
    ...vueApi,
    igGrid: passthroughApi.igGrid,
    igGridSelection: passthroughApi.igGridSelection,
    dataBind: passthroughApi.dataBind,
    attr: passthroughApi.attr,
    trigger: passthroughApi.dispatch,
    ntsGridList: passthroughApi.ntsGridList,
    ntsGrid,
    isPassthrough: () => isPassthrough.value,
});

onBeforeUnmount(() => {
    destroy();
});
</script>

<template>
    <div class="nts-grid-wrapper nts-grid-vue">
        <NtsGridList
            v-if="isPassthrough"
            :id="passthroughGridId"
            ref="gridListRef"
            v-model="passthroughState.modelValue"
            :columns="passthroughColumns"
            :data-source="passthroughState.dataSource"
            :enable-tooltip="options.enableTooltip !== false"
            :height="options.height"
            :multiple="passthroughState.multiple"
            :primary-key="options.primaryKey"
            :rows="typeof options.rows === 'number' ? options.rows : undefined"
            :width="options.width"
            class="nts-grid-passthrough"
        />
        <NtsTGrid v-else ref="gridRef" :options="tgridOptions"/>
    </div>
</template>
