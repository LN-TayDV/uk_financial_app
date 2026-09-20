/**
 * Base composable cho form controls - trích xuất logic chung từ NtsTextEditor, NtsNumberEditor
 * @module composables/useNtsControl
 */
import {computed, type ComputedRef, type Ref} from 'vue';
import {useNtsControlError} from '../errors/useNtsControlError';

/** Props chuẩn cho control có validation */
export interface NtsControlProps {
    name?: string;
    enable?: boolean;
    readonly?: boolean;
    required?: boolean;
    error?: boolean;
    constraint?: string;
}

/** Emit chuẩn cho control có validation */
export interface NtsControlEmits {
    (e: 'update:modelValue', value: unknown): void;
    (e: 'change', value: unknown): void;
    (e: 'validate', valid: boolean): void;
}

/** Result từ useNtsControl */
export interface UseNtsControlReturn {
    /** Ref đến input element */
    inputRef: Ref<HTMLElement | null>;
    /** Control có lỗi không */
    hasError: ComputedRef<boolean>;
    /** Control có lỗi (hàm) */
    fieldHasError: ComputedRef<boolean>;
    /** Thông báo lỗi hiện tại */
    errorMessage: ComputedRef<string>;
    /** Wrapper class với error state */
    wrapperClass: ComputedRef<string[]>;
    /** ID cho input element */
    inputId: ComputedRef<string | undefined>;
    /** Sync error style lên DOM */
    syncErrorStyle: () => void;
}

/**
 * Composable base cho form controls - trích xuất logic chung
 * @param inputRef - Ref đến input element
 * @param props - Props của component
 * @param extraErrorClass - Thêm class error tùy chỉnh
 */
export function useNtsControl<T extends NtsControlProps>(
    inputRef: Ref<HTMLElement | null>,
    props: T,
    extraErrorClass?: ComputedRef<string>,
): UseNtsControlReturn {
    const {
        fieldHasError,
        errorMessage,
        syncErrorStyle,
    } = useNtsControlError(inputRef);

    const showError = computed(() => props.error || fieldHasError.value);

    const wrapperClass = computed(() => {
        const classes = ['nts-control-wrapper', 'ntsControl'];
        if (extraErrorClass?.value) {
            classes.push(extraErrorClass.value);
        }
        if (showError.value) {
            classes.push('error');
        }
        if (props.enable === false) {
            classes.push('ui-state-disabled');
        }
        return classes;
    });

    const inputId = computed(() =>
        props.name ? `nts-control-${props.name}` : undefined,
    );

    const hasError = computed(() => showError.value);

    return {
        inputRef,
        hasError,
        fieldHasError,
        errorMessage,
        wrapperClass,
        inputId,
        syncErrorStyle,
    };
}

/**
 * Hook để bind validation cho control
 */
export function useControlValidation<T>(
    inputRef: Ref<HTMLElement | null>,
    emit: (e: 'validate', valid: boolean) => void,
    onValidate: () => {isValid: boolean},
    syncErrorStyle: () => void,
) {
    const onBlur = () => {
        if (inputRef.value?.closest('.ntsControl')?.getAttribute('data-enable') === 'false') return;
        const result = onValidate();
        if (!result.isValid) {
            syncErrorStyle();
        }
    };

    const onValidateEvent = () => {
        const result = onValidate();
        syncErrorStyle();
        emit('validate', result.isValid);
    };

    return {
        onBlur,
        onValidateEvent,
    };
}
