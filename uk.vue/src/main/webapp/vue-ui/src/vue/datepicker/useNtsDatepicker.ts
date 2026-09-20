/**
 * datepicker-ko-ext â€EntsDatePicker bindingï¿½Eï¿½Eue composableï¿½Eï¿½E */
import {nextTick, onMounted, onUnmounted, ref, unref, watch} from 'vue';
import {formatPattern} from '@/time/dayjs-parse';
import {getControlName} from '@/resource/get-control-name';
import {useNtsControlError} from '@/vue/errors/useNtsControlError';
import {inferDatePickerValueType, resolveDatePickerFormats,} from './datepicker-config';
import {
    createDatepickerValidator,
    type DatepickerValidationContext,
    formatDayOfWeekLabelFromText,
} from './datepicker-validation';
import {DatePickerNormalizer} from './datepicker-normalizer';
import {DATEPICKER_LANGUAGE} from './datepicker-locale';
import type {NtsDatepickerJQueryInstance} from './load-datepicker';
import {ensureDatepicker} from './load-datepicker';
import {attachDatepickerFlip, detachDatepickerFlip} from './datepicker-flip';
import {patchDatepickerOpenOnUserFocusOnly} from './datepicker-focus-show';
import {computeDateJump} from './datepicker-jump';
import {syncModelToPicker} from './sync-model-to-picker';
import {createDatepickerChangeHandlers} from './useNtsDatepicker-handlers';
import type {UseNtsDatepickerOptions, UseNtsDatepickerReturn} from './useNtsDatepicker-types';

export type {UseNtsDatepickerOptions, UseNtsDatepickerReturn} from './useNtsDatepicker-types';

let idSeq: number = 0;

export function useNtsDatepicker(opts: UseNtsDatepickerOptions): UseNtsDatepickerReturn {
    const inputId: string = `nts-dp-${++idSeq}-${Date.now()}`;

    let $input: NtsDatepickerJQueryInstance | null = null;
    let normalizer: DatePickerNormalizer | null = null;
    let syncing: boolean = false;
    let checkValid: boolean = true;
    let onValidateEvent: (() => void) | null = null;
    let onMousedown: ((e: MouseEvent) => void) | null = null;
    let isBackDone = true;
    let isNextDone = true;
    let pendingShow = false;
    let cancelDeferShow: (() => void) | null = null;

    const dayOfWeekLabel = ref<string>('');
    const {setError, clearErrors, clearKibanError, hasError} = useNtsControlError(opts.inputRef);

    const formatConfig = () =>
        resolveDatePickerFormats({
            type: unref(opts.type),
            dateFormat: unref(opts.format),
            valueFormat: unref(opts.valueFormat),
            fiscalYear: unref(opts.fiscalYear),
        });

    const validationCtx = (): DatepickerValidationContext => ({
        name: getControlName(unref(opts.name) ?? ''),
        constraint: unref(opts.constraint),
        required: unref(opts.required) ?? false,
        formats: formatConfig(),
        valueType: inferDatePickerValueType(opts.modelValue.value, unref(opts.valueType)),
        acceptJapaneseCalendar: unref(opts.acceptJapaneseCalendar) !== false,
        type: unref(opts.type),
    });

    const setDayOfWeekLabel = (label: string): void => {
        dayOfWeekLabel.value = label;
        opts.onDayOfWeekChange?.(label);
    };

    const emitParsed = (parsed: any): void => {
        if (parsed instanceof Date || typeof parsed === 'string' || parsed == null) {
            opts.onUpdate(parsed as string | Date | null);
            opts.onChange?.(parsed as string | Date | null);
        } else {
            opts.onUpdate(String(parsed));
            opts.onChange?.(String(parsed));
        }
    };

    const {handleChange, handleBlur, handleValidate} = createDatepickerChangeHandlers({
        getInput: () => $input,
        getModelValue: () => opts.modelValue.value,
        getSyncing: () => syncing,
        setSyncing: (v) => {
            syncing = v;
        },
        getCheckValid: () => checkValid,
        validationCtx,
        clearErrors,
        clearKibanError,
        setError,
        setDayOfWeekLabel,
        emitParsed,
        onValidate: opts.onValidate,
    });

    const syncToInput = (): void => {
        if (!$input) {
            return;
        }
        syncing = true;
        syncModelToPicker({
            $input,
            modelValue: opts.modelValue.value,
            formats: formatConfig(),
            cssRanger: unref(opts.cssRanger) as Record<string, any> | undefined,
            onDayOfWeek: setDayOfWeekLabel,
            onValidate: handleValidate,
        });
        syncing = false;
    };

    const applyBounds = (): void => {
        if (!$input) {
            return;
        }
        $input.datepicker('setStartDate', opts.startDate?.value ?? undefined);
        $input.datepicker('setEndDate', opts.endDate?.value ?? undefined);
        $input.data('startDate', opts.startDate?.value ?? null);
        $input.data('endDate', opts.endDate?.value ?? null);
    };

    const applyNormalizerOptions = (): void => {
        normalizer
            ?.setCssRanger(unref(opts.cssRanger))
            .setDefaultCss(unref(opts.defaultClass) ?? '')
            .fiscalMonthsMode(Boolean(unref(opts.fiscalMonthsMode)));
    };

    const allowJump = (delta: number): boolean => {
        const debounceMs: number = unref(opts.clickTimeButtons) ?? 0;
        if (debounceMs === 0) {
            return true;
        }
        if (delta < 0) {
            if (!isBackDone) {
                return false;
            }
            isBackDone = false;
            window.setTimeout(() => {
                isBackDone = true;
            }, debounceMs);
            return true;
        }
        if (!isNextDone) {
            return false;
        }
        isNextDone = false;
        window.setTimeout(() => {
            isNextDone = true;
        }, debounceMs);
        return true;
    };

    const emitJumpValue = (nextText: string): void => {
        const ctx: DatepickerValidationContext = validationCtx();
        const fmts = ctx.formats;
        const result = createDatepickerValidator(ctx).validate(nextText);
        clearErrors();
        if (!result.isValid) {
            if (checkValid) {
                setError(result.errorMessage, result.errorCode);
            }
            return;
        }
        if (fmts.hasDayOfWeek) {
            setDayOfWeekLabel(formatDayOfWeekLabelFromText(nextText, fmts));
        }
        if (typeof result.parsedValue === 'string') {
            if (ctx.type === 'date') {
                const momentDate: string = formatPattern(result.parsedValue, fmts.valueFormat || undefined);
                const d: Date = new Date(momentDate.replace(/-/g, '/'));
                emitParsed(new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate())));
            } else {
                emitParsed(result.parsedValue);
            }
        } else {
            emitParsed(result.parsedValue as string | Date | null);
        }
    };

    const jumpDate = (delta: number): void => {
        if (!allowJump(delta)) {
            return;
        }
        const el: HTMLInputElement | null = opts.inputRef.value;
        if (!el) {
            return;
        }

        const fmts = formatConfig();
        const currentText: string = String(el.value || opts.modelValue.value || '').trim();
        const nextText: string | null = computeDateJump(currentText, delta, fmts.isoFormat);
        if (!nextText) {
            return;
        }

        el.value = nextText;

        if ($input) {
            handleChange();
            return;
        }
        emitJumpValue(nextText);
    };

    const openPickerNow = (): void => {
        if (!$input) {
            pendingShow = true;
            return;
        }
        opts.inputRef.value?.focus();
        $input.datepicker('show');
    };

    const scheduleRevealPicker = (): void => {
        cancelDeferShow?.();
        cancelDeferShow = null;

        if (!opts.deferShowUntilClickEnd) {
            window.setTimeout(openPickerNow, 0);
            return;
        }

        let done = false;
        let fallbackId = 0;
        const cleanup = (): void => {
            document.removeEventListener('click', onOpeningClick, true);
            window.clearTimeout(fallbackId);
            cancelDeferShow = null;
        };
        const finish = (): void => {
            if (done) return;
            done = true;
            cleanup();
            window.setTimeout(openPickerNow, 0);
        };
        const onOpeningClick = (): void => finish();

        document.addEventListener('click', onOpeningClick, true);
        fallbackId = window.setTimeout(finish, 150);
        cancelDeferShow = cleanup;
    };

    const init = async (): Promise<void> => {
        await nextTick();
        await ensureDatepicker();

        const el: HTMLInputElement | null = opts.inputRef.value;
        if (!el) {
            return;
        }

        el.id = inputId;
        $input = $(el);
        const cfg = formatConfig();

        $input.data('required', unref(opts.required) ?? false);
        const name: string | undefined = unref(opts.name);
        if (name) {
            el.setAttribute('data-name', name);
        }

        if (unref(opts.pickOnly)) {
            el.readOnly = true;
            el.style.cursor = 'default';
        }

        const pickerZIndex = opts.zIndex ?? 11000;
        $input.data('ntsPickerZIndex', pickerZIndex);

        $input.datepicker({
            language: DATEPICKER_LANGUAGE,
            format: cfg.isoFormat,
            startDate: opts.startDate?.value ?? undefined,
            endDate: opts.endDate?.value ?? undefined,
            autoHide: opts.autoHide ?? true,
            weekStart: 0,
            zIndex: pickerZIndex,
        });

        patchDatepickerOpenOnUserFocusOnly($input);

        normalizer = DatePickerNormalizer.getInstance(
            $input,
            undefined,
            undefined,
            unref(opts.clickTimeButtons) ?? 0,
            opts.funcChangeYearOnTooltip,
        )
            .setCssRanger(unref(opts.cssRanger))
            .fiscalMonthsMode(Boolean(unref(opts.fiscalMonthsMode)))
            .setDefaultCss(unref(opts.defaultClass) ?? '');

        $input.data('dateNormalizer', normalizer);
        $input.data('startDate', opts.startDate?.value ?? null);
        $input.data('endDate', opts.endDate?.value ?? null);

        if (opts.flipPicker !== false) {
            attachDatepickerFlip($input);
        }
        syncToInput();

        $input.on('change', handleChange);
        $input.on('blur', handleBlur);
        $input.on('pick.datepicker', () => {
            opts.onPickerPick?.();
        });

        const wrapper: HTMLElement | null = opts.wrapperRef?.value ?? el.parentElement;
        if (wrapper) {
            onValidateEvent = handleValidate;
            wrapper.addEventListener('validate', onValidateEvent);
        }

        onMousedown = (event: MouseEvent): void => {
            checkValid = (event.target as HTMLElement).closest('.datepicker-dropdown') == null;
        };
        document.addEventListener('mousedown', onMousedown);

        if (!opts.enable.value) {
            $input.prop('disabled', true);
        }

        if (opts.autoOpen || pendingShow) {
            pendingShow = false;
            scheduleRevealPicker();
        }
    };

    const revealPicker = (): void => {
        if (!$input) {
            pendingShow = true;
            return;
        }
        scheduleRevealPicker();
    };

    onMounted(() => void init());

    watch(() => opts.modelValue.value, syncToInput);
    watch(
        () => opts.enable.value,
        (en: boolean) => {
            if (!$input) {
                return;
            }
            if (!en) {
                $input.datepicker('hide');
            }
            $input.prop('disabled', !en);
            if (opts.prevButtonRef?.value) {
                opts.prevButtonRef.value.disabled = !en;
            }
            if (opts.nextButtonRef?.value) {
                opts.nextButtonRef.value.disabled = !en;
            }
        },
    );
    watch(() => [opts.startDate?.value, opts.endDate?.value] as const, applyBounds);
    watch(() => unref(opts.required), (r: boolean | undefined) => $input?.data('required', r ?? false));
    watch(() => unref(opts.cssRanger), () => applyNormalizerOptions(), {deep: true});
    watch(
        () => [unref(opts.fiscalMonthsMode), unref(opts.defaultClass)] as const,
        () => applyNormalizerOptions(),
    );

    onUnmounted(() => {
        cancelDeferShow?.();
        cancelDeferShow = null;
        const wrapper: HTMLElement | null | undefined =
            opts.wrapperRef?.value ?? opts.inputRef.value?.parentElement ?? null;
        if (wrapper && onValidateEvent) {
            wrapper.removeEventListener('validate', onValidateEvent);
        }
        if (onMousedown) {
            document.removeEventListener('mousedown', onMousedown);
        }
        if ($input) {
            if (opts.flipPicker !== false) {
                detachDatepickerFlip($input);
            }
            $input.off('change blur pick.datepicker focus.datepicker');
            $input.datepicker('destroy');
            $input = null;
            normalizer = null;
        }
    });

    return {
        inputId,
        dayOfWeekLabel,
        validate: handleValidate,
        hasError,
        setInitDate: (date: Date | null): void => {
            if ($input && date) {
                // Stock @chenfengyuan/datepicker â€EsetDate thay cho setInitDate (UK fork cÅ©)
                $input.datepicker('setDate', date);
            }
        },
        jumpDate,
        showPicker: revealPicker,
    };
}

export const common_ui_datepicker_useNtsDatepicker = {
    useNtsDatepicker,
} as const;
