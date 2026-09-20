<script lang="ts" setup>
/** radiobox-ko-ext ntsRadioBoxGroup */
import NtsButtonLink from '../buttons/NtsButtonLink.vue';

defineOptions({name: 'NtsRadioBoxGroup'});

export interface RadioOption {
    id?: string;
    title?: string;
    icon?: string;
    enable?: boolean;
    visible?: boolean;
}

const props = withDefaults(
    defineProps<{
        modelValue?: string | number;
        options?: RadioOption[];
        optionsText?: string;
        optionsValue?: string;
        direction?: 'horizontal' | 'vertical' | 'vertical-link';
        tabindex?: number | string;
        /** ntsSwitchButton â€Eswitchbox-wrappers */
        switchbox?: boolean;
        /** KO group / name â€Ethuá»™c tÃ­nh name input radio */
        group?: string;
        name?: string;
        error?: boolean;
    }>(),
    {options: () => [], direction: 'horizontal', optionsText: 'title', optionsValue: 'id'},
);

const emit = defineEmits<{
    'update:modelValue': [value: string | number | undefined];
    change: [value: string | number | undefined];
}>();

const labelOf = (o: RadioOption) => String((o as Record<string, any>)[props.optionsText] ?? o.title ?? '');
const valueOf = (o: RadioOption) => (o as Record<string, any>)[props.optionsValue] ?? o.id;

const visibleOptions = () => props.options.filter((o) => o.visible !== false);

const select = (o: RadioOption) => {
    if (o.enable === false) return;
    const v = valueOf(o) as string | number;
    emit('update:modelValue', v as any);
    emit('change', v as any);
};

const onLinkValueChange = (value: any) => {
    const v = value as string | number | undefined;
    emit('update:modelValue', v as any);
    emit('change', v as any);
};

const radioName = () => props.group || props.name;

const itemClass = (opt: RadioOption) => [
    'radio-wrapper',
    'nts-input',
    labelOf(opt) ? 'with-text' : 'without-text',
];
</script>

<template>
    <div
        :class="{ 'switchbox-wrappers': switchbox, error: error }"
        class="radio-wrappers nts-input"
        tabindex="-1"
    >
        <template v-for="opt in visibleOptions()" :key="String(valueOf(opt))">
            <nts-button-link
                v-if="direction === 'vertical-link'"
                :disabled="opt.enable === false"
                :icon="opt.icon || 'CHECKBOX'"
                :model-value="modelValue"
                :text="labelOf(opt)"
                :value="valueOf(opt)"
                @update:model-value="onLinkValueChange"
            />
            <label v-else :class="itemClass(opt)">
                <input
                    :checked="modelValue === valueOf(opt)"
                    :disabled="opt.enable === false"
                    :name="radioName()"
                    type="radio"
                    @change="select(opt)"
                />
                <span>{{ labelOf(opt) }}</span>
            </label>
        </template>
    </div>
</template>
