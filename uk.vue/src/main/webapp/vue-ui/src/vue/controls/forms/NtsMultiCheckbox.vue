<script lang="ts" setup>
/** checkbox-ko-ext ntsMultiCheckBox */
import NtsCheckbox from './NtsCheckbox.vue';

defineOptions({name: 'NtsMultiCheckbox'});

/** Option item trong checkbox group */
export type CheckboxOption<T = unknown> = Record<string, T>;

const props = withDefaults(
    defineProps<{
        modelValue?: unknown[];
        options?: CheckboxOption[];
        optionText?: string;
        optionValue?: string;
        enable?: boolean;
        error?: boolean;
    }>(),
    {options: () => []},
);

const emit = defineEmits<{
    'update:modelValue': [value: unknown[]];
}>();
</script>

<template>
    <div :class="{error}" class="checkbox-wrappers nts-input" tabindex="-1">
        <NtsCheckbox
            v-for="(opt, i) in options"
            :key="i"
            :enable="enable"
            :model-value="modelValue"
            :text="optionText ? String(opt[optionText]) : undefined"
            :value="optionValue ? opt[optionValue] : opt"
            multiple
            @update:model-value="emit('update:modelValue', $event as unknown[])"
        />
    </div>
</template>
