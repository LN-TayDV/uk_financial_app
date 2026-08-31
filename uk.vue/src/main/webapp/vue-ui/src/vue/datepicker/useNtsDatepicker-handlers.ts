/**
 * useNtsDatepicker ? handler change / blur / validate
 */
import {formatPattern} from '@/time/dayjs-parse';
import type {NtsDatepickerJQueryInstance} from './load-datepicker';
import {
    createDatepickerValidator,
    type DatepickerValidationContext,
    formatDatepickerDisplayText,
    formatDayOfWeekLabelFromText,
    formatDayOfWeekLabelFromValue,
    parsedValueToDisplayDate,
    validateMinMax,
} from './datepicker-validation';

export interface DatepickerHandlerDeps {
    getInput: () => NtsDatepickerJQueryInstance | null;
    getModelValue: () => unknown;
    getSyncing: () => boolean;
    setSyncing: (v: boolean) => void;
    getCheckValid: () => boolean;
    validationCtx: () => DatepickerValidationContext;
    clearErrors: () => void;
    clearKibanError: () => void;
    setError: (message: string, errorCode: string, businessError?: boolean, messageParams?: unknown[]) => void;
    setDayOfWeekLabel: (label: string) => void;
    emitParsed: (parsed: string | Date | null) => void;
    onValidate?: () => void;
}

export function createDatepickerChangeHandlers(deps: DatepickerHandlerDeps) {
    const handleChange = (): void => {
        const $input = deps.getInput();
        if (!$input || deps.getSyncing()) {
            return;
        }
        if ($input.data('change')) {
            $input.data('change', false);
            return;
        }

        const ctx: DatepickerValidationContext = deps.validationCtx();
        const fmts = ctx.formats;
        const newText: string = String($input.val() ?? '');
        const result = createDatepickerValidator(ctx).validate(newText);
        deps.clearErrors();

        if (result.isValid) {
            if (
                !validateMinMax(
                    $input,
                    result.parsedValue,
                    ctx,
                    ctx.name,
                    (msg, code) => {
                        if (typeof msg === 'string') {
                            deps.setError(msg, code);
                            return;
                        }
                        const params = msg.messageParams ?? [];
                        deps.setError(
                            nts.uk.resource.getMessage(msg.messageId, params),
                            code,
                            false,
                            params,
                        );
                    },
                    () => deps.setDayOfWeekLabel(''),
                )
            ) {
                return;
            }

            if (fmts.hasDayOfWeek) {
                deps.setDayOfWeekLabel(formatDayOfWeekLabelFromText(newText, fmts));
            }

            if (typeof result.parsedValue === 'string') {
                const currentModel = deps.getModelValue();
                const nextModel = result.parsedValue;
                deps.setSyncing(true);
                $input.data('change', true);

                if (ctx.type === 'date') {
                    const momentDate: string = formatPattern(result.parsedValue, fmts.valueFormat || undefined);
                    const d: Date = new Date(momentDate.replace(/-/g, '/'));
                    const parsed = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
                    if (parsed.getTime() !== (currentModel instanceof Date ? currentModel.getTime() : NaN)
                        && nextModel !== String(currentModel ?? '')) {
                        deps.emitParsed(parsed);
                    }
                } else if (nextModel !== String(currentModel ?? '')) {
                    deps.emitParsed(result.parsedValue);
                }

                $input.data('change', false);

                const date: Date | null = parsedValueToDisplayDate(result.parsedValue, ctx);
                if (date) {
                    const vf: string = fmts.valueFormat || fmts.isoFormat;
                    const displayVal: string = formatDatepickerDisplayText(
                        result.parsedValue,
                        vf,
                        fmts.isoFormat,
                    );

                    $input.data('change', true);
                    $input.datepicker('setDate', date);
                    if (displayVal && displayVal !== 'Invalid date') {
                        $input.val(displayVal);
                    }
                    $input.data('change', false);
                }

                deps.setSyncing(false);
            } else {
                deps.emitParsed(result.parsedValue as string | Date | null);
            }
        } else if (deps.getCheckValid()) {
            deps.setError(result.errorMessage, result.errorCode);
            if (newText !== String(deps.getModelValue() ?? '')) {
                deps.emitParsed(newText);
            }
        }
    };

    const handleBlur = (): void => {
        const $input = deps.getInput();
        if (!$input || !deps.getCheckValid()) {
            return;
        }
        const ctx: DatepickerValidationContext = deps.validationCtx();
        const newText: string = String($input.val() ?? '');
        const result = createDatepickerValidator(ctx).validate(newText);

        if (!result.isValid) {
            deps.setError(result.errorMessage, result.errorCode);
        } else if (ctx.formats.hasDayOfWeek) {
            deps.setDayOfWeekLabel(formatDayOfWeekLabelFromText(newText, ctx.formats));
        }
    };

    const handleValidate = (): void => {
        const $input = deps.getInput();
        if (!$input) {
            return;
        }
        const ctx: DatepickerValidationContext = deps.validationCtx();
        const newText: string = String($input.val() ?? '');
        const result = createDatepickerValidator(ctx).validate(newText);
        deps.clearKibanError();

        if (!result.isValid) {
            deps.setError(result.errorMessage, result.errorCode);
        } else if (ctx.formats.hasDayOfWeek) {
            const vf: string = ctx.formats.valueFormat || ctx.formats.isoFormat;
            deps.setDayOfWeekLabel(formatDayOfWeekLabelFromValue(result.parsedValue, vf, ctx.formats));
        }

        deps.onValidate?.();
    };

    return {handleChange, handleBlur, handleValidate};
}
