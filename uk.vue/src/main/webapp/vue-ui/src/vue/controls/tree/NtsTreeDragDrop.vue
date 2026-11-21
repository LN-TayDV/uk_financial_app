<script lang="ts" setup>
/**
 * tree-ko-ext ntsTreeDragAndDrop — ig-tree-background + DnD + ROW_HEIGHT 30px
 */
import {ref} from 'vue';
import NtsTreeView from './NtsTreeView.vue';
import type {TreeNodeData, TreeNodeId} from './tree-types';

defineOptions({name: 'NtsTreeDragDrop'});

const props = withDefaults(
    defineProps<{
        dataSource?: TreeNodeData[];
        primaryKey?: string;
        optionsText?: string;
        primaryText?: string;
        childDataKey?: string;
        modelValue?: TreeNodeId;
        enable?: boolean;
        height?: number;
        width?: number | string;
        /** KO rows — chiều cao = rows × 30 */
        rows?: number;
        initialExpandDepth?: number;
        /** Tất cả text căn trái — không có indent cho hierarchy */
        flatTextAlign?: boolean;
    }>(),
    {enable: true, flatTextAlign: false},
);

const emit = defineEmits<{
    (e: 'update:modelValue', value: TreeNodeId | TreeNodeId[]): void;
    (e: 'update:dataSource', rows: TreeNodeData[]): void;
    (e: 'nodeMoved', payload: {nodeId: TreeNodeId; targetId: TreeNodeId}): void;
    (e: 'sourcechanging'): void;
}>();

const onNodeMoved = (payload: {nodeId: TreeNodeId; targetId: TreeNodeId}) => {
    emit('nodeMoved', payload);
};

const treeRef = ref<InstanceType<typeof NtsTreeView> | null>(null);

defineExpose(
    new Proxy(
        {},
        {
            get(_target, prop: string) {
                return (...args: unknown[]) => {
                    const api = treeRef.value as Record<string, unknown> | null;
                    const fn = api?.[prop];
                    if (typeof fn === 'function') {
                        return (fn as (...a: unknown[]) => unknown).apply(api, args);
                    }
                    return fn;
                };
            },
        },
    ) as InstanceType<typeof NtsTreeView>,
);
</script>

<template>
    <NtsTreeView
        ref="treeRef"
        :child-data-key="childDataKey"
        :data-source="dataSource"
        :enable="enable"
        :flat-text-align="flatTextAlign"
        :height="height"
        :initial-expand-depth="initialExpandDepth"
        :model-value="modelValue"
        :primary-key="primaryKey"
        :primary-text="primaryText ?? optionsText"
        :rows="rows"
        :width="width"
        class="nts-tree-dnd"
        draggable
        @sourcechanging="emit('sourcechanging')"
        @update:model-value="emit('update:modelValue', $event as TreeNodeId | TreeNodeId[])"
        @update:data-source="emit('update:dataSource', $event as TreeNodeData[])"
        @selection-change="emit('update:modelValue', $event as TreeNodeId | TreeNodeId[])"
        @node-moved="onNodeMoved"
    />
</template>
