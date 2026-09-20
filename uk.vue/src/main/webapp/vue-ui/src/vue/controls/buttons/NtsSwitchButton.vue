<script lang="ts" setup>
import type {RadioOption} from '../forms/NtsRadioBoxGroup.vue';
/** switch-button-ko-ext â€Ewrapper ntsRadioBoxGroup */
import NtsRadioBoxGroup from '../forms/NtsRadioBoxGroup.vue';

defineOptions({name: 'NtsSwitchButton'});

defineProps<{
    modelValue?: string | number;
    options?: RadioOption[];
    direction?: 'horizontal' | 'vertical' | 'vertical-link';
}>();

defineEmits<{
    'update:modelValue': [value: string | number | undefined];
}>();
</script>

<template>
    <NtsRadioBoxGroup
        :direction="direction ?? 'horizontal'"
        :model-value="modelValue"
        :options="options"
        switchbox
        @update:model-value="$emit('update:modelValue', $event as any)"
    />
</template>
