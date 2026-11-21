<script lang="ts" setup>
/**
 * tree-ko-ext / igTree — ig-tree-background + ROW_HEIGHT 30px
 */
import {computed, nextTick, onMounted, ref, watch} from 'vue';
import NtsTreeNode from './NtsTreeNode.vue';
import {computeIgTreeShellWidthFromData} from './tree-measure';
import {hasGttFixedScrollHeight, resolveGttShellHeightPx, resolveGttShellWidthStyle} from '../../grid/gtt-shell-size';
import {createTreeViewApi} from './tree-view-api';
import {createTreeDragApi} from './tree-drag-api';
import {TREE_DEFAULT_TEXT_LENGTH} from './tree-constants';
import OverflowTooltipHost from '../../shared/OverflowTooltipHost.vue';
import {useOverflowTooltip} from '../../shared/useOverflowTooltip';
import type {TreeNodeData, TreeNodeId} from './tree-types';

defineOptions({name: 'NtsTreeView'});

/** Re-export for external use */
export type {TreeNodeData, TreeNodeId} from './tree-types';

const props = withDefaults(
    defineProps<{
        dataSource?: TreeNodeData[];
        options?: TreeNodeData[];
        primaryKey?: string;
        optionsValue?: string;
        primaryText?: string;
        optionsText?: string;
        childDataKey?: string;
        optionsChild?: string;
        modelValue?: string | number | (string | number)[];
        selectedValues?: (string | number)[];
        multiple?: boolean;
        height?: number | string;
        width?: number | string;
        /** KO rows — chiều cao = rows × TREE_ROW_HEIGHT */
        rows?: number;
        enable?: boolean;
        initialExpandDepth?: number;
        draggable?: boolean;
        /** Tree DnD — flat text alignment */
        flatTextAlign?: boolean;
        /** Giới hạn độ dài text + tooltip */
        length?: number;
        /** Hiển thị hover tooltip */
        enableTooltip?: boolean;
    }>(),
    {
        dataSource: () => [],
        enable: true,
        enableTooltip: true,
        multiple: false,
        initialExpandDepth: 0,
        draggable: false,
        flatTextAlign: false,
        length: TREE_DEFAULT_TEXT_LENGTH,
    },
);

const emit = defineEmits<{
    (e: 'update:modelValue', value: string | number | (string | number)[]): void;
    (e: 'update:dataSource', rows: TreeNodeData[]): void;
    (e: 'selectionChange', value: string | number | (string | number)[]): void;
    (e: 'nodeMoved', payload: { nodeId: string | number; targetId: string | number }): void;
    (e: 'sourcechanging'): void;
}>();

const nodes = computed(() => props.dataSource ?? props.options ?? []);
const valueKey = () => props.primaryKey ?? props.optionsValue ?? 'code';
const textKey = () => props.primaryText ?? props.optionsText ?? 'name';
const childKey = () => props.childDataKey ?? props.optionsChild ?? 'children';

const useFlatTextAlign = computed(() => !!props.flatTextAlign);

const expandedIds = ref(new Set<string | number>());
const disabledIds = ref(new Set<string | number>());
const dragId = ref<unknown>(null);
const rootRef = ref<HTMLElement | null>(null);
const localNodes = ref<TreeNodeData[]>([]);
/** DOM wrapper — max-content cho ul/li tree content width */
const contentWidthPx = ref<number | null>(null);

watch(
    () => nodes.value,
    (v) => {
        localNodes.value = JSON.parse(JSON.stringify(v ?? [])) as TreeNodeData[];
    },
    {immediate: true, deep: true},
);

const expandDepth = (list: TreeNodeData[], depth: number, current = 0) => {
    if (current >= depth) return;
    for (const n of list) {
        const key = n[valueKey()];
        if (key !== undefined) expandedIds.value.add(key as string | number);
        const ch = n[childKey()] as TreeNodeData[] | undefined;
        if (ch?.length) expandDepth(ch, depth, current + 1);
    }
};

watch(
    () => [nodes.value, props.initialExpandDepth] as const,
    () => {
        expandedIds.value = new Set();
        expandDepth(nodes.value, props.initialExpandDepth ?? 0);
    },
    {immediate: true, deep: true},
);

const selectedSet = computed(() => {
    const v = props.modelValue ?? props.selectedValues;
    if (Array.isArray(v)) return new Set(v);
    if (v != null) return new Set([v]);
    return new Set<string | number>();
});

/** TreeGrid — resize observer cho tree content width */
const lockContentWidth = () => {
    if (props.width != null && props.width !== '') {
        contentWidthPx.value = null;
        return;
    }

    const fixed = hasGttFixedScrollHeight({height: props.height, rows: props.rows});

    contentWidthPx.value = computeIgTreeShellWidthFromData(
        localNodes.value,
        textKey(),
        childKey(),
        useFlatTextAlign.value,
        {addScrollGutter: fixed, maxContentLength: props.length},
    );
};

const hasFixedShellWidth = computed(
    () =>
        (props.width != null && props.width !== '')
        || contentWidthPx.value != null,
);

watch(
    () => [localNodes.value, useFlatTextAlign.value, props.height, props.rows, props.length, props.width] as const,
    () => {
        lockContentWidth();
    },
    {deep: true},
);

onMounted(() => {
    lockContentWidth();
});

const {state: cellTooltipState, rebind: rebindCellTooltip} = useOverflowTooltip(rootRef, {
    resolveCell: (el) => {
        const label = el.closest('.tree-node-label') as HTMLElement | null;
        if (!label) return null;
        return label;
    },
    boundsSelectors: ['.nts-tree-view', '.ig-tree-background'],
    enabled: () => props.enableTooltip,
});

watch(
    expandedIds,
    () => {
        nextTick(() => rebindCellTooltip());
    },
    {deep: true},
);

const hasFixedScrollHeight = computed(() =>
    hasGttFixedScrollHeight({height: props.height, rows: props.rows}),
);

const shellStyle = computed(() => {
    const style: Record<string, string> = {};
    if (props.width != null && props.width !== '') {
        Object.assign(style, resolveGttShellWidthStyle(props.width));
    } else if (contentWidthPx.value != null) {
        Object.assign(style, resolveGttShellWidthStyle(contentWidthPx.value));
    } else {
        style.width = 'auto';
        style.maxWidth = '100%';
        style.alignSelf = 'flex-start';
    }
    const shellHeight = resolveGttShellHeightPx({height: props.height, rows: props.rows});
    if (shellHeight != null) {
        style.height = `${shellHeight}px`;
    }
    return style;
});

/** Scroll container — overflow hidden để TreeGrid content không bị crop */
const scrollStyle = computed(() => {
    const fixed = hasFixedScrollHeight.value;
    const style: Record<string, string> = {
        overflowX: 'hidden',
        overflowY: fixed ? 'scroll' : 'auto',
    };
    if (fixed) {
        style.flex = '1 1 auto';
        style.minHeight = '0';
    }
    return style;
});

const onSelect = (id: TreeNodeId) => {
    if (!props.enable || disabledIds.value.has(id)) return;
    if (props.multiple) {
        const list = [...selectedSet.value];
        const idx = list.indexOf(id);
        if (idx >= 0) list.splice(idx, 1);
        else list.push(id);
        emit('update:modelValue', list);
        emit('selectionChange', list);
    } else {
        emit('update:modelValue', id);
        emit('selectionChange', id);
    }
};

const onToggle = (id: TreeNodeId) => {
    const s = new Set(expandedIds.value);
    if (s.has(id)) s.delete(id);
    else s.add(id);
    expandedIds.value = s;
};

const onDragStart = (id: TreeNodeId) => {
    if (!props.draggable || !props.enable) return;
    dragId.value = id;
};

const onDrop = (targetId: TreeNodeId) => {
    if (dragId.value == null || dragId.value === targetId) return;
    emit('nodeMoved', {nodeId: dragId.value as TreeNodeId, targetId});
    dragId.value = null;
};

const deselectAll = () => {
    const empty: TreeNodeId[] = [];
    emit('update:modelValue', props.multiple ? empty : ('' as unknown as TreeNodeId));
    emit('selectionChange', props.multiple ? empty : ('' as unknown as TreeNodeId));
};

const treeApi = createTreeViewApi({
    nodes: localNodes,
    valueKey,
    childKey,
    selectedSet,
    expandedIds,
    disabledIds,
    multiple: () => !!props.multiple,
    enable: () => !!props.enable,
    onSelect,
    onDeselectAll: deselectAll,
    rootRef,
});

const dragApi = createTreeDragApi({
    getNodes: () => localNodes.value,
    setNodes: (rows) => {
        localNodes.value = rows;
        emit('update:dataSource', rows);
        emit('sourcechanging');
    },
    valueKey,
    childKey,
    treeViewApi: treeApi,
    rootRef,
    onSourceChanging: () => emit('sourcechanging'),
});

defineExpose(props.draggable ? {...treeApi, ...dragApi} : treeApi);
</script>

<template>
    <div
        ref="rootRef"
        :class="[
            'ig-tree-background ui-igtree ui-widget nts-tree-view',
            {
                'gtt-tree-has-width': hasFixedShellWidth,
                'gtt-tree-fixed-height': hasFixedScrollHeight,
            },
        ]"
        :style="shellStyle"
        tabindex="-1"
    >
        <div :style="scrollStyle" class="ui-igtree-scrollbody">
            <ul class="ui-igtree-root ui-widget-content tree-root">
                <NtsTreeNode
                    v-for="(n, i) in localNodes"
                    :key="String(n[valueKey()] ?? i)"
                    :child-key="childKey()"
                    :disabled-ids="disabledIds"
                    :draggable="draggable"
                    :enable="enable"
                    :expanded-ids="expandedIds"
                    :flat-text-align="useFlatTextAlign"
                    :multiple="multiple"
                    :node="n"
                    :selected-ids="selectedSet"
                    :text-key="textKey()"
                    :value-key="valueKey()"
                    @drop="onDrop"
                    @select="onSelect"
                    @toggle="onToggle"
                    @drag-start="onDragStart"
                />
            </ul>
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
