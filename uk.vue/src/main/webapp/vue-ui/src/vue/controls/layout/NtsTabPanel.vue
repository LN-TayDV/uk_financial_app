<script lang="ts" setup>
/** tabpanel-ko-ext / ntsTabPanel */
import {computed} from 'vue';
import NtsRadioBoxGroup from '../forms/NtsRadioBoxGroup.vue';

defineOptions({name: 'NtsTabPanel'});

export interface TabModel {
    id: string;
    title: string;
    content?: string;
    icon?: string;
    enable?: boolean;
    visible?: boolean;
}

const props = withDefaults(
    defineProps<{
        modelValue?: string;
        dataSource?: TabModel[];
        direction?: 'horizontal' | 'vertical' | 'vertical-link';
    }>(),
    {dataSource: () => [], direction: 'horizontal'},
);

const emit = defineEmits<{ 'update:modelValue': [id: string] }>();

const active = computed({
    get: () => props.modelValue ?? props.dataSource[0]?.id,
    set: (v) => emit('update:modelValue', v as string as any),
});

const tabs = computed(() => props.dataSource.filter((t) => t.visible !== false));
</script>

<template>
    <div :class="[`${direction}`, $slots.default ? 'has-content' : 'no-content']" class="tabs-panel nts-tab-panel">
        <div class="tabs-list">
            <NtsRadioBoxGroup
                v-model="active"
                :direction="direction"
                :options="tabs"
                options-text="title"
                options-value="id"
            />
        </div>
        <div v-if="$slots.default" class="tabs-content">
            <slot/>
        </div>
    </div>
</template>
