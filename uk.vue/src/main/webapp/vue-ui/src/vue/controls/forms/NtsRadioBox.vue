<script lang="ts" setup>
/** Tương đương radiobox-ko-ext (chọn đơn) */
import {computed} from 'vue';
import {useI18nText} from '../../composables/useI18n';

defineOptions({name: 'NtsRadioBox'});

/** Value type cho radio option */
export type RadioValue = string | number | boolean;

const props = withDefaults(
    defineProps<{
        modelValue?: RadioValue;
        name?: string;
        text?: string;
        value: RadioValue;
        readonly?: boolean;
        disabled?: boolean;
        enable?: boolean;
        textAlign?: string;
        error?: boolean;
    }>(),
    {enable: true},
);

const emit = defineEmits<{
    'update:modelValue': [value: RadioValue];
    change: [value: RadioValue];
}>();

const label = useI18nText(() => props.text || props.name);
const isDisabled = computed(() => props.disabled || props.readonly || props.enable === false);
const checked = computed(() => props.modelValue === props.value);

const wrapperClass = computed(() => [
    'radio-wrapper',
    'nts-input',
    label.value ? 'with-text' : 'without-text',
    props.textAlign === 'left' ? 'text-left' : '',
    props.error ? 'error' : '',
]);

const onChange = () => {
    if (isDisabled.value) return;
    emit('update:modelValue', props.value);
    emit('change', props.value);
};
</script>

<template>
    <label :class="wrapperClass">
        <input
            :checked="checked"
            :disabled="isDisabled"
            :name="typeof name === 'string' ? name : undefined"
            type="radio"
            @change="onChange"
        />
        <span>{{ label }}</span>
    </label>
</template>
