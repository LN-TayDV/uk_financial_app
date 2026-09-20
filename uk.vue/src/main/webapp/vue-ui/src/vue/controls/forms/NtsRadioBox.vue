<script lang="ts" setup>
/** TÆ°Æ¡ng Ä‘Æ°Æ¡ng radiobox-ko-ext (chá»n Ä‘Æ¡n) */
import {computed} from 'vue';
import {useI18nText} from '../../composables/useI18n';

defineOptions({name: 'NtsRadioBox'});

const props = withDefaults(
    defineProps<{
        modelValue?: any;
        name?: string;
        text?: string;
        value: any;
        readonly?: boolean;
        disabled?: boolean;
        enable?: boolean;
        textAlign?: string;
        error?: boolean;
    }>(),
    {enable: true},
);

const emit = defineEmits<{
    'update:modelValue': [value: any];
    change: [value: any];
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
    emit('update:modelValue', props.value as any);
    emit('change', props.value as any);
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
