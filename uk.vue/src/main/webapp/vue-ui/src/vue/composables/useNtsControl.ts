/**
 * Base composable cho form controls - trÃ­ch xuáº¥t logic chung tá»« NtsTextEditor, NtsNumberEditor
 * @module composables/useNtsControl
 */
import {computed, type ComputedRef, type Ref} from 'vue';
import {useNtsControlError} from '../errors/useNtsControlError';

/** Props chuáº©n cho control cÃ³ validation */
export interface NtsControlProps {
    name?: string;
    enable?: boolean;
    readonly?: boolean;
    required?: boolean;
    error?: boolean;
    constraint?: string;
}

/** Emit chuáº©n cho control cÃ³ validation */
export interface NtsControlEmits {
    (e: 'update:modelValue', value: unknown): void;
    (e: 'change', value: unknown): void;
    (e: 'validate', valid: boolean): void;
}

/** Result tá»« useNtsControl */
export interface UseNtsControlReturn {
    /** Ref Ä‘áº¿n input element */
    inputRef: Ref<HTMLElement | null>;
    /** Control cÃ³ lá»—i khÃ´ng */
    hasError: ComputedRef<boolean>;
    /** Control cÃ³ lá»—i (hÃ m) */
    fieldHasError: ComputedRef<boolean>;
    /** ThÃ´ng bÃ¡o lá»—i hiá»‡n táº¡i */
    errorMessage: ComputedRef<string>;
    /** Wrapper class vá»›i error state */
    wrapperClass: ComputedRef<string[]>;
    /** ID cho input element */
    inputId: ComputedRef<string | undefined>;
    /** Sync error style lÃªn DOM */
    syncErrorStyle: () => void;
}

/**
 * Composable base cho form controls - trÃ­ch xuáº¥t logic chung
 * @param inputRef - Ref Ä‘áº¿n input element
 * @param props - Props cá»§a component
 * @param extraErrorClass - ThÃªm class error tÃ¹y chá»‰nh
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
 * Hook Ä‘á»ƒ bind validation cho control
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
