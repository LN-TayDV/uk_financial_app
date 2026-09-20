/**
 * TÆ°Æ¡ng Ä‘Æ°Æ¡ng editor-ko-ext NumberEditorProcessor.getValidator
 */
import {viLocale} from '../../locale/vi';
import type {IValidator} from './types';
import {NumberValidator} from './validators-full';
import {getConstraint} from './validators';

export interface NumberEditorValidatorOptions {
    name?: string;
    constraint?: string;
    required?: boolean;
    min?: number;
    max?: number;
    decimallength?: number;
    grouplength?: number;
    defaultValue?: string | number;
}

function resolveControlName(name?: string): string {
    if (!name) return '';
    try {
        return nts.uk.resource.getText(name) || name;
    } catch {
        return name;
    }
}

function resolvePrimitiveName(opts: NumberEditorValidatorOptions): string {
    if (opts.constraint) return opts.constraint;
    return opts.decimallength && opts.decimallength > 0 ? 'Decimal' : 'Integer';
}

/** KO NumberEditorProcessor.getValidator */
export function createNumberEditorValidator(opts: NumberEditorValidatorOptions): IValidator {
    const name = resolveControlName(opts.name);
    const primitive = resolvePrimitiveName(opts);
    const fromCtx = getConstraint(primitive);

    const option: Record<string, unknown> = {
        required: opts.required ?? false,
        decimallength: opts.decimallength ?? fromCtx?.mantissaMaxLength ?? 0,
        defaultValue: opts.defaultValue,
    };
    if (opts.grouplength && opts.grouplength > 0) {
        option.groupseperator = viLocale.number.groupSeparator;
    }

    const validator = new NumberValidator(name, primitive, option);

    const patch: Record<string, unknown> = {};
    if (opts.min != null) patch.min = opts.min;
    if (opts.max != null) patch.max = opts.max;
    if (opts.decimallength != null && fromCtx?.mantissaMaxLength == null) {
        patch.mantissaMaxLength = opts.decimallength;
    }
    if (Object.keys(patch).length > 0) {
        validator.constraint = {...validator.constraint, ...patch};
    }

    return validator;
}

/** B? m?t global cong khai (window.nts.uk ? ???c registerNtsUkGlobals tham chi?u. Khong ???c xoa) */
export const common_ui_validation_number_editor_validator_factory = {
    createNumberEditorValidator,
} as const;
