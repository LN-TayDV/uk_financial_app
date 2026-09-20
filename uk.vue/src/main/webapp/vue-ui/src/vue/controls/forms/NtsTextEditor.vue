<script lang="ts" setup>
/** Ã” nháº­p má»™t dÃ²ng â€” port editor-ko-ext ntsTextEditor */
import {computed, nextTick, onMounted, ref, toRef} from 'vue';
import {countHalf} from '../../../text/count-half';
import {createEditorValidator} from '../../validation/editor-validator-factory';
import {useNtsControlError} from '../../errors/useNtsControlError';
import {getConstraint} from '../../validation/validators';
import {isEditorNavigationKey} from './editor-navigation-keys';
import {getControlInputText} from './get-control-input-text';
import {useControlInputDraft} from './useControlInputDraft';

defineOptions({name: 'NtsTextEditor'});

/** TÆ°Æ¡ng Ä‘Æ°Æ¡ng KO editor-ko-ext characterWidth */
const CHAR_WIDTH = 9;

const props = withDefaults(
    defineProps<{
        modelValue?: string;
        name?: string;
        /** KO data-bind constraint â€ƒEtÃªn primitive hoáº·c { maxLength } */
        constraint?: string | { maxLength?: number };
        enable?: boolean;
        required?: boolean;
        readonly?: boolean;
        checkInputAny?: boolean;
        /** KO immediateValidate */
        immediateValidate?: boolean;
        error?: boolean;
    }>(),
    {modelValue: '', enable: true},
);

const emit = defineEmits<{
    'update:modelValue': [value: string];
    change: [value: string];
    validate: [valid: boolean];
}>();

const inputRef = ref<HTMLInputElement | null>(null);
const {draftText, onFocus, releaseFocus} = useControlInputDraft(toRef(props, 'modelValue'));
const {
    setError,
    clearErrors,
    clearKibanError,
    fieldHasError,
    syncErrorStyle,
    errorMessage,
} = useNtsControlError(inputRef);

const constraintName = computed(() =>
    typeof props.constraint === 'string' ? props.constraint : '',
);

const maxLengthOnly = computed(() =>
    typeof props.constraint === 'object' ? props.constraint?.maxLength : undefined,
);

const inputStyle = computed(() => {
    const max =
        maxLengthOnly.value
        ?? (constraintName.value ? getConstraint(constraintName.value)?.maxLength : undefined);
    if (max && max > 0) {
        return {width: `${max * CHAR_WIDTH}px}`};
    }
    return undefined;
});

const showError = computed(() => props.error || fieldHasError.value);
const hasError = computed(() => showError.value);

const validator = () => {
    if (constraintName.value) {
        return createEditorValidator({
            name: props.name,
            constraint: constraintName.value,
            required: props.required,
            checkInputAny: props.checkInputAny,
        });
    }
    if (props.required || maxLengthOnly.value != null) {
        return createEditorValidator({
            name: props.name,
            constraint: '',
            required: props.required,
            checkInputAny: props.checkInputAny,
        });
    }
    return null;
};

const getInputText = (): string =>
    getControlInputText(inputRef.value, draftText.value || props.modelValue);

const runValidate = (text: string, isCheckExpression = false) => {
    const v = validator();
    if (!v) return {isValid: true, parsedValue: text, errorMessage: '', errorCode: ''};
    const result = v.validate(text, {isCheckExpression});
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
    const result = runValidate(text, true);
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
    const result = runValidate(text, true);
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
    const result = runValidate(text, true);
    if (result.isValid) {
        clearErrors();
        const parsed = String(result.parsedValue ?? text);
        draftText.value = parsed;
        if (props.modelValue !== parsed) {
            emit('update:modelValue', parsed);
        }
        emit('change', parsed);
        emit('validate', true);
    } else {
        applyValidationError(result);
        draftText.value = text;
        emit('update:modelValue', text);
        emit('change', text);
        emit('validate', false);
    }
};

const onInput = (e: Event) => {
    let v = (e.target as HTMLInputElement).value;
    const max =
        maxLengthOnly.value
        ?? (constraintName.value ? getConstraint(constraintName.value)?.maxLength : undefined);
    if (max && countHalf(v) > max) {
        v = v.slice(0, max);
        (e.target as HTMLInputElement).value = v;
    }
    draftText.value = v;
    emit('update:modelValue', v);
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
    <!-- KO TextEditorProcessor: div.nts-editor-wrapped -->
    <div :class="{ error: showError }" class="nts-editor-wrapped ntsControl">
        <input
            ref="inputRef"
            :id="name ? `nts-editor-${name}` : undefined"
            :data-name="name"
            :disabled="!enable"
            :readonly="readonly"
            :required="required"
            :style="inputStyle"
            :value="draftText"
            :aria-invalid="showError"
            :aria-describedby="showError && errorMessage ? `nts-editor-error-${name}` : undefined"
            class="nts-editor nts-input"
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
            :id="`nts-editor-error-${name}`"
            class="nts-editor-error-message"
            role="alert"
        >
            {{ errorMessage }}
        </span>
    </div>
</template>
