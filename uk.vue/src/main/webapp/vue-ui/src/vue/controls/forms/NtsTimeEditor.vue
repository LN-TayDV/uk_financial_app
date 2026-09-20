<script lang="ts" setup>
/** editor-ko-ext ntsTimeEditor â€” hiá»ƒn thá»‹ vi-VN, model legacy */
import {computed, ref, watch} from 'vue';
import {viLocale} from '@/locale/vi';
import {resolveTimeEditorFormats, toTimeEditorDisplay, toTimeEditorModelValue,} from '@/time/time-editor-format';

defineOptions({name: 'NtsTimeEditor'});

const props = withDefaults(
    defineProps<{
        modelValue?: string;
        enable?: boolean;
        required?: boolean;
        readonly?: boolean;
        /** TÆ°Æ¡ng Ä‘Æ°Æ¡ng TimeEditorOption.width (px) */
        width?: string;
        /** TÆ°Æ¡ng Ä‘Æ°Æ¡ng KO inputFormat */
        inputFormat?: string;
        /** Trong cáº·p ngÃ y giá» â€” gáº¯n time-editor / datetimepair-component */
        variant?: 'default' | 'datetimepair';
        /** KO mode year / fiscal â€” hiá»ƒn thá»‹ Ä‘Æ¡n vá»‹ symbol-left */
        mode?: 'year' | 'fiscal' | string;
        error?: boolean;
    }>(),
    {modelValue: '', enable: true, variant: 'default'},
);

const emit = defineEmits<{
    'update:modelValue': [value: string];
    change: [value: string];
}>();

const formats = computed(() => resolveTimeEditorFormats(props.inputFormat, props.mode));
const displayText = ref('');

watch(
    () => [props.modelValue, props.inputFormat, props.mode] as const,
    () => {
        displayText.value = toTimeEditorDisplay(props.modelValue ?? '', formats.value);
    },
    {immediate: true},
);

const inputClasses = computed(() => {
    const classes: Record<string, boolean> = {
        'nts-editor': true,
        'nts-input': true,
        'time-editor': props.variant === 'datetimepair',
        'datetimepair-component': props.variant === 'datetimepair',
    };
    if (props.mode === 'year' || props.mode === 'fiscal') {
        classes['year-only-picker'] = true;
    }
    if (props.mode === 'fiscal') {
        classes['fiscal-year-picker'] = true;
    }
    return classes;
});

const hasSymbol = computed(() => props.mode === 'year' || props.mode === 'fiscal');

const symbolContent = computed(() =>
    props.mode === 'year' ? viLocale.datepicker.yearSuffix : viLocale.datepicker.fiscalYearSuffix,
);

const wrapperClass = computed(() => {
    const classes = ['nts-editor-wrapped', 'ntsControl'];
    if (hasSymbol.value) {
        classes.push('symbol', 'symbol-left');
        if (props.mode === 'fiscal') {
            classes.push('symbol-fiscal');
        }
    }
    if (props.error) classes.push('error');
    return classes;
});

const inputStyle = computed(() => {
    const w = props.width?.trim();
    if (!w || w === '100%') return undefined;
    return {width: w.includes('px') ? w : `${w}px`};
});

const normalizeClock = (t: string): string => {
    if (!t || props.inputFormat !== 'H:mm:ss') return t;
    const parts = t.split(':');
    if (parts.length === 2) return `${parts[0]}:${parts[1]}:00`;
    return t;
};

const commitValue = (raw: string): void => {
    const normalized = normalizeClock(raw.trim());
    const model = toTimeEditorModelValue(normalized, formats.value);
    const display = toTimeEditorDisplay(model, formats.value);
    displayText.value = display;
    emit('update:modelValue', model as any);
    emit('change', model as any);
};

const onInput = (e: Event) => {
    displayText.value = (e.target as HTMLInputElement).value;
};

const onBlur = (e: Event) => {
    const el = e.target as HTMLInputElement;
    commitValue(el.value);
    el.value = displayText.value;
};
</script>

<template>
    <span :class="wrapperClass" :data-content="hasSymbol ? symbolContent : undefined">
        <input
            :class="inputClasses"
            :disabled="!enable"
            :readonly="readonly"
            :required="required"
            :style="inputStyle"
            :value="displayText"
            autocomplete="off"
            type="text"
            @blur="onBlur"
            @input="onInput"
        />
    </span>
</template>
