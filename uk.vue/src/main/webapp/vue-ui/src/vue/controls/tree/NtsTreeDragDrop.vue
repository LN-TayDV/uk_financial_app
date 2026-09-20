<script lang="ts" setup>
/**
 * tree-ko-ext ntsTreeDragAndDrop â€Eig-tree-background + DnD + ROW_HEIGHT 30px
 */
import {ref} from 'vue';
import NtsTreeView from './NtsTreeView.vue';

defineOptions({name: 'NtsTreeDragDrop'});

const props = withDefaults(
    defineProps<{
        dataSource?: Record<string, any>[];
        primaryKey?: string;
        optionsText?: string;
        primaryText?: string;
        childDataKey?: string;
        modelValue?: any;
        enable?: boolean;
        height?: number;
        width?: number | string;
        /** KO rows â€Echiá»u cao = rows ÃE30 */
        rows?: number;
        initialExpandDepth?: number;
        /** å…¨è¡Œãƒ†ã‚­ã‚¹ãƒˆå·¦æEï¿½ï¿½ï¿½Eï¿½æ—¢å®šï¿½EéšŽå±¤ã‚¤ãƒ³ãƒEï¿½ï¿½ãƒˆã‚ã‚Šï¼E*/
        flatTextAlign?: boolean;
    }>(),
    {enable: true, flatTextAlign: false},
);

const emit = defineEmits<{
    'update:modelValue': [value: any];
    'update:dataSource': [rows: Record<string, any>[]];
    nodeMoved: [payload: { nodeId: any; targetId: any }];
    sourcechanging: [];
}>();

const treeRef = ref<InstanceType<typeof NtsTreeView> | null>(null);

defineExpose(
    new Proxy(
        {},
        {
            get(_target, prop: string) {
                return (...args: any[]) => {
                    const api = treeRef.value as Record<string, any> | null;
                    const fn = api?.[prop];
                    if (typeof fn === 'function') {
                        return (fn as (...a: any[]) => any).apply(api, args);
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
        @update:model-value="emit('update:modelValue', $event as any)"
        @update:data-source="emit('update:dataSource', $event as any)"
        @selection-change="emit('update:modelValue', $event as any)"
        @node-moved="emit('nodeMoved', $event as any)"
    />
</template>
