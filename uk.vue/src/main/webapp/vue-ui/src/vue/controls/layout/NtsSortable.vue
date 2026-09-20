<script lang="ts" setup>
/**
 * sortable-ko-ext ntsSortable â€Edata-bind="ntsSortable: { data, isEnabled, beforeMove, ... }"
 */
import {computed, nextTick, onMounted, onUnmounted, ref, unref, watch} from 'vue';
import {attachNtsSortable, resolveSortableList} from '../../sortable/nts-sortable-engine';
import type {NtsSortableBindingValue} from '../../sortable/types';

defineOptions({name: 'NtsSortable'});

const props = defineProps<{
    /** ToÃ n bá»Edata-bind="ntsSortable: options" */
    options?: NtsSortableBindingValue;
}>();

const rootRef = ref<any>(null);
let api: ReturnType<typeof attachNtsSortable> | null = null;

const bindingValue = computed((): NtsSortableBindingValue => props.options ?? {});

const list = computed(() => resolveSortableList(bindingValue.value));

function itemKey(item: any, index: number): string | number {
    if (item && typeof item === 'object' && 'id' in item) {
        return (item as { id: string | number }).id;
    }
    return index;
}

async function mountSortable(): Promise<void> {
    await nextTick();
    const el = rootRef.value;
    if (!el) return;
    api?.dispose();
    api = attachNtsSortable(el, () => bindingValue.value);
}

onMounted(() => {
    void mountSortable();
});

onUnmounted(() => {
    api?.dispose();
    api = null;
});

watch(
    () => [list.value.length, unref(bindingValue.value.isEnabled), bindingValue.value],
    () => {
        nextTick(() => {
            if (api) api.update();
            else void mountSortable();
        });
    },
    {deep: true},
);
</script>

<template>
    <div ref="rootRef" class="nts-sortable">
        <template v-for="(item, index) in list" :key="itemKey(item, index)">
            <slot :$data="item" :index="index" :item="item"/>
        </template>
    </div>
</template>
