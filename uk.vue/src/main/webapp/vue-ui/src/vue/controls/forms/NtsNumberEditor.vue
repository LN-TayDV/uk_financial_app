<script lang="ts" setup>
/** Ô nhập số — port editor-ko-ext ntsNumberEditor */
import {computed, nextTick, onMounted, ref, toRef} from 'vue';
import {createNumberEditorValidator} from '../../validation/number-editor-validator-factory';
import {useNtsControlError} from '../../errors/useNtsControlError';
import {isEditorNavigationKey} from './editor-navigation-keys';
import {getControlInputText} from './get-control-input-text';
import {resolveNumberModelEmit, useControlInputDraft} from './useControlInputDraft';

defineOptions({name: 'NtsNumberEditor'});

const props = withDefaults(
    defineProps<{
        modelValue?: number | string | null;
        name?: string;
        /** KO data-bind constraint  Etên primitiveValue */
        constraint?: string;
        enable?: boolean;
        required?: boolean;
        readonly?: boolean;
        min?: number;
        max?: number;
        /** KO option.decimallength */
        decimallength?: number;
        /** KO option.grouplength */
        grouplength?: number;
        defaultValue?: string | number;
        /** KO symbolChar + symbolPosition */
        symbolChar?: string;
        symbolPosition?: 'left' | 'right';
        /** KO currencyformat / currencyposition */
        currencyformat?: string;
        currencyposition?: 'left' | 'right';
        /** KO immediateValidate  Erun validate() once after mount */
        immediateValidate?: boolean;
        error?: boolean;
    }>(),
    {enable: true, symbolPosition: 'right', currencyposition: 'right', decimallength: 0},
);

const emit = defineEmits<{
    'update:modelValue': [value: number | null];
    change: [value: number | null];
    validate: [valid: boolean];
}>();

const inputRef = ref<HTMLInputElement | null>(null);
const {draftText, onFocus, releaseFocus} = useControlInputDraft(
    toRef(props, 'modelValue'),
);
const {
    setError,
    clearErrors,
    clearKibanError,
    hasError,
    fieldHasError,
    syncErrorStyle,
    errorMessage,
} = useNtsControlError(inputRef);

const hasSymbol = computed(
    () => !!(props.symbolChar || props.currencyformat),
);

const showError = computed(() => props.error || fieldHasError.value);

const wrapperClass = computed(() => {
    const classes = ['nts-editor-wrapped', 'ntsControl'];
    if (hasSymbol.value) {
        classes.push('symbol');
        const pos = props.currencyformat
            ? props.currencyposition
            : props.symbolPosition;
        classes.push(pos === 'left' ? 'symbol-left' : 'symbol-right');
    }
    if (showError.value) classes.push('error');
    return classes;
});

const symbolContent = computed(() => {
    if (props.currencyformat === 'JPY') return '\u00A5';
    if (props.currencyformat === 'VND') return '\u20AB';
    if (props.currencyformat) return '$';
    return props.symbolChar ?? '';
});

const validator = () =>
    createNumberEditorValidator({
        name: props.name,
        constraint: props.constraint,
        required: props.required,
        min: props.min,
        max: props.max,
        decimallength: props.decimallength,
        grouplength: props.grouplength,
        defaultValue: props.defaultValue,
    });

const toModelNumber = (parsed: unknown): number | null => {
    if (parsed === '' || parsed == null) return null;
    const n = Number(parsed);
    return Number.isNaN(n) ? null : n;
};

const getInputText = (): string =>
    getControlInputText(inputRef.value, draftText.value || props.modelValue);

const runValidate = (text: string) => {
    const result = validator().validate(text);
    return {
        isValid: result.isValid,
        parsedValue: result.parsedValue,
        errorMessage: result.errorMessage,
        errorCode: result.errorCode,
    };
};

const applyValidationError = (result: ReturnType<typeof runValidate>, replace = true) => {
    if (!result.isValid) {
        if (replace) clearErrors();
        setError(result.errorMessage, result.errorCode, false);
        syncErrorStyle();
        emit('validate', false);
        return false;
    }
    return true;
};

const onKeyup = (e: KeyboardEvent) => {
    if (!props.enable || props.readonly || inputRef.value?.readOnly) return;
    const code = e.keyCode || e.which;
    if (isEditorNavigationKey(code)) return;

    const text = getInputText();
    const result = runValidate(text);
    clearErrors();
    if (!result.isValid) {
        setError(result.errorMessage, result.errorCode, false);
    }
    syncErrorStyle();
    emit('validate', result.isValid);
};

const onBlur = () => {
    if (!props.enable || props.readonly || inputRef.value?.readOnly) return;
    const text = getInputText();
    const result = runValidate(text);
    if (!applyValidationError(result)) {
        return;
    }
    releaseFocus();
    draftText.value = String(result.parsedValue ?? text);
    clearKibanError();
};

const onChange = () => {
    if (!props.enable || props.readonly || inputRef.value?.readOnly) return;
    const text = getInputText();
    const result = runValidate(text);
    if (result.isValid) {
        clearErrors();
        const parsed = toModelNumber(result.parsedValue);
        draftText.value = String(result.parsedValue ?? text);
        if (props.modelValue !== parsed) {
            emit('update:modelValue', parsed);
        }
        emit('change', parsed);
        emit('validate', true);
    } else {
        applyValidationError(result);
        emit('validate', false);
    }
};

const onInput = (e: Event) => {
    const raw = (e.target as HTMLInputElement).value;
    draftText.value = raw;
    const resolved = resolveNumberModelEmit(raw);
    if (resolved !== 'skip') {
        emit('update:modelValue', resolved);
    }
};

const onValidateEvent = () => {
    const text = getInputText();
    const result = runValidate(text);
    if (!result.isValid) {
        applyValidationError(result);
    } else {
        clearKibanError();
        clearErrors();
    }
    syncErrorStyle();
    emit('validate', result.isValid);
};

onMounted(() => {
    if (!props.immediateValidate) return;
    void nextTick(() => {
        requestAnimationFrame(() => onValidateEvent());
    });
});

defineExpose({
    validate: onValidateEvent,
    hasError,
    getInputElement: () => inputRef.value,
});
</script>

<template>
    <span :class="wrapperClass" :data-content="hasSymbol ? symbolContent : undefined">
        <input
            ref="inputRef"
            :id="name ? `nts-number-${name}` : undefined"
            :data-name="name"
            :disabled="!enable"
            :readonly="readonly"
            :required="required"
            :value="draftText"
            :aria-invalid="showError"
            :aria-describedby="showError && errorMessage ? `nts-number-error-${name}` : undefined"
            class="nts-editor nts-input"
            inputmode="decimal"
            type="text"
            @blur="onBlur"
            @change="onChange"
            @focus="onFocus"
            @input="onInput"
            @keyup="onKeyup"
            @validate="onValidateEvent"
        />
        <span
            v-if="showError && errorMessage"
            :id="`nts-number-error-${name}`"
            class="nts-number-error-message"
            role="alert"
        >
            {{ errorMessage }}
        </span>
    </span>
</template>
