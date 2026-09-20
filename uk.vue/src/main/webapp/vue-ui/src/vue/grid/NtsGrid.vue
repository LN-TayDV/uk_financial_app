<script lang="ts" setup>
/**
 * ntsGrid â€Etriá»ƒn khai Vue (engine NtsTGrid, tÆ°Æ¡ng Ä‘Æ°Æ¡ng base.web ntsgrid-jquery-ext)
 * Khi chÆ°a Ä‘á»‹nh nghÄ©a ntsControls dÃ¹ng igGrid passthrough (NtsGridList)
 */
import {computed, onBeforeUnmount, reactive, ref, shallowRef, watch} from 'vue';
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

/** Kiá»ƒu defineExpose â€EInstanceType<typeof NtsTGrid> IDE khÃ´ng resolve Ä‘Æ°á»£c */
const gridRef = ref<NtsTGridExpose | null>(null);
const gridListRef = ref<NtsGridListExpose | null>(null);

const isPassthrough = computed(() => props.options.ntsControls === undefined);
const tgridOptions = computed(() => toTGridOptions(props.options));

const passthroughState = reactive({
    modelValue: undefined as GridListModelValue | undefined,
    multiple: isSelectionMultiple([
        ...(props.options.features ?? []),
        ...(props.options.ntsFeatures ?? []),
    ]),
});

// DÃ¹ng shallowRef thay vÃ¬ deep reactive Ä‘á»ƒ trÃ¡nh deep comparison tá»‘n kÃ©m
const dataSource = shallowRef<Record<string, unknown>[]>(props.options.dataSource ?? []);

watch(
    () => passthroughState.modelValue,
    (v) => {
        if (isPassthrough.value) {
            emit('selectionChange', v as GridListModelValue);
        }
    },
);

// Chá»‰ watch reference, khÃ´ng deep watch - cáº£i thiá»‡n performance Ä‘Ã¡ng ká»ƒ
watch(
    () => props.options.dataSource,
    (v) => {
        dataSource.value = v ?? [];
    },
);

const passthroughColumns = computed(() => mapColumnsToGridList(props.options.columns ?? []));
const passthroughGridId = computed(
    () => props.options.gridId ?? (props.options as { id?: string }).id,
);

const passthroughApi = createGridPassthroughApi({
    getOptions: () => props.options,
    getDataSource: () => dataSource.value,
    setDataSource: (rows) => {
        dataSource.value = rows;
    },
    getSelected: () => passthroughState.modelValue,
    setSelected: (id) => {
        passthroughState.modelValue = id;
    },
    getMultiple: () => passthroughState.multiple,
    setMultiple: (v) => {
        passthroughState.multiple = v;
    },
    getOuterElement: () => gridListRef.value?.getOuterElement() ?? null,
    gridListApi: () => gridListRef.value,
});

function tGrid(): NtsTGridExpose | null {
    return gridRef.value;
}

function updateRow(rowId: unknown, object: Record<string, unknown>): void {
    const api = tGrid();
    if (!api) {
        console.warn('[NtsGrid] Grid API not available');
        return;
    }
    try {
        Object.entries(object).forEach(([key, value]) => {
            api.updateCell(rowId, key, value);
        });
    } catch (err) {
        console.error('[NtsGrid] Failed to update row:', rowId, err);
        throw err;
    }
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

/** $.fn.ntsGrid('action') â€Ehá»Etrá»£ cáº£ passthrough / TGrid */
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
            :data-source="dataSource"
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
