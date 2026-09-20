<script lang="ts" setup>
/**
 * listbox-ko-ext ntsListBox â€EntsGridList + listbox-wrapper
 */
import {computed, onMounted, onUnmounted, ref} from 'vue';
import {randomId} from '../../../util/browser';
import NtsGridList from '../../grid/NtsGridList.vue';
import type {GridColumn} from '../../grid/grid-types';
import {columnWidthFromLength, GRID_MAX_WIDTH_CHAR} from '../../grid/grid-constants';
import {resolveGttShellHeightPx} from '../../grid/gtt-shell-size';

defineOptions({name: 'NtsListBox'});

const props = withDefaults(
    defineProps<{
        id?: string;
        options?: Record<string, any>[];
        dataSource?: Record<string, any>[];
        optionsValue?: string;
        optionsText?: string;
        primaryKey?: string;
        primaryText?: string;
        modelValue?: any | any[];
        multiple?: boolean;
        columns?: GridColumn[];
        rows?: number;
        height?: number;
        width?: number | string;
        enable?: boolean;
        /** çœç•¥ã‚»ãƒ« hover tooltip */
        enableTooltip?: boolean;
        required?: boolean;
        name?: string;
    }>(),
    {options: () => [], multiple: false, rows: 10, enable: true, enableTooltip: true},
);

const emit = defineEmits<{
    'update:modelValue': [value: any | any[]];
    selectionChange: [value: any | any[]];
    selectionChanging: [detail: any];
}>();

const wrapperId = computed(() => props.id ?? `listbox_${randomId()}`);
const wrapperRef = ref<any>(null);
const gridRef = ref<InstanceType<typeof NtsGridList> | null>(null);

const GRID_CMD = 'nts-gridlist-cmd';

const pk = () => props.primaryKey ?? props.optionsValue ?? 'code';
const textKey = () => props.primaryText ?? props.optionsText ?? 'name';

/** åˆECSS â€Eæ—§ KO setupTooltip(showLimited) ã¨åŒæ§˜ã« text-limited ã‚’ä»˜ä¸E*/
const withTextLimited = (css?: string) => {
    const base = (css ?? 'nts-column').trim();
    return base.includes('text-limited') ? base : `${base} text-limited`.trim();
};

const rows = computed(() => props.dataSource ?? props.options);

const igColumns = computed((): GridColumn[] => {
    if (props.columns?.length) {
        const cols = props.columns.map((c) => ({
            ...c,
            key: c.key ?? c.prop ?? '',
            headerText: '',
            columnCssClass: withTextLimited(c.columnCssClass),
        }));
        const hasKey = cols.some((c) => c.key === pk());
        if (!hasKey) {
            cols.push({
                key: pk(),
                headerText: '',
                hidden: true,
                width: columnWidthFromLength(GRID_MAX_WIDTH_CHAR),
                columnCssClass: 'nts-column',
            });
        }
        return cols;
    }
    return [
        {
            key: pk(),
            hidden: true,
            width: columnWidthFromLength(GRID_MAX_WIDTH_CHAR),
            columnCssClass: 'nts-column',
        },
        {
            key: textKey(),
            length: GRID_MAX_WIDTH_CHAR,
            headerText: '',
            columnCssClass: withTextLimited('nts-column'),
        },
    ];
});

/** height å„ªå…ˆã€ãªã‘ã‚Œã° rows ã‚EGridList ã¸å§”è­² */
const shellHeight = computed(() =>
    resolveGttShellHeightPx({height: props.height, rows: props.rows, includeHeader: false}),
);
const gridRows = computed(() => (props.height != null ? undefined : props.rows));

const onSelect = (v: any | any[]) => {
    if (!props.enable) return;
    emit('update:modelValue', v as any);
    emit('selectionChange', v as any);
};

const onChanging = (detail: any) => {
    emit('selectionChanging', detail as any);
};

defineExpose({
    deselectAll: () => gridRef.value?.deselectAll(),
    selectAll: () => gridRef.value?.selectAll(),
    getSelected: () => gridRef.value?.getSelected(),
    setSelected: (id: any | any[]) => gridRef.value?.setSelected(id),
});

const onGridCmd = (e: Event) => {
    const detail = (e as CustomEvent<{ action?: string }>).detail;
    if (detail?.action === 'selectAll') gridRef.value?.selectAll();
    else if (detail?.action === 'deselectAll') gridRef.value?.deselectAll();
};

onMounted(() => {
    wrapperRef.value?.addEventListener(GRID_CMD, onGridCmd);
});

onUnmounted(() => {
    wrapperRef.value?.removeEventListener(GRID_CMD, onGridCmd);
});
</script>

<template>
    <div
        :id="wrapperId"
        ref="wrapperRef"
        :class="{ error: false, disabled: !enable }"
        class="listbox-wrapper nts-list-box"
        tabindex="0"
    >
        <NtsGridList
            :id="`${wrapperId}_grid`"
            ref="gridRef"
            :columns="igColumns"
            :data-source="rows"
            :enable="enable"
            :enable-tooltip="enableTooltip"
            :height="shellHeight"
            :model-value="modelValue"
            :multiple="multiple"
            :primary-key="pk()"
            :rows="gridRows"
            :show-header="false"
            :width="width"
            table-class="ntsListBox ntsControl"
            @selectionchanging="onChanging"
            @update:model-value="onSelect"
        />
    </div>
</template>
