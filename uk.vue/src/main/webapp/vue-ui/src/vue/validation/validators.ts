/**
 * Core validation.ts (cho Vue)
 */
import {countHalf} from '../../text/count-half';
import {isNullOrEmpty} from '../../util';
import {getConstraintFromContext} from '../../view-context';
import type {IValidator, ValidationOption} from './types';
import {ValidationResult} from './types';

export interface ConstraintLike {
    maxLength?: number;
    min?: number | string;
    max?: number | string;
    charType?: string;
    stringExpression?: RegExp;
    required?: boolean;
    checkInputAny?: boolean;
    valueType?: string;
    mantissaMaxLength?: number;
    /** @Msg ?o?????????????b?Z?[?WID?i??????? validator ???? ID?j */
    messageId?: string;
}

export function getConstraint(name?: string): ConstraintLike | undefined {
    if (!name) return undefined;
    const c = getConstraintFromContext(name);
    if (c) return c as ConstraintLike;
    try {
        return (nts.uk as { ui?: { validation?: { getConstraint?: (n: string) => ConstraintLike } } })
            .ui?.validation?.getConstraint?.(name);
    } catch {
        return undefined;
    }
}

/** Ki?m tra b?t bu?c */
export class RequiredValidator implements IValidator {
    constructor(private fieldName = '') {
    }

    validate(inputText: string, option?: ValidationOption): ValidationResult {
        const result = new ValidationResult();
        if (!isNullOrEmpty(inputText) || option?.required === false) {
            result.success(inputText);
            return result;
        }
        try {
            result.fail(nts.uk.resource.getMessage('MsgB_1', [this.fieldName]), 'MsgB_1');
        } catch {
            result.fail('Required', 'MsgB_1');
        }
        return result;
    }
}

/** ?? dai t?i ?a (quy ??i n?a-width) */
export class MaxLengthValidator implements IValidator {
    constructor(
        private fieldName = '',
        private maxLength?: number,
    ) {
    }

    validate(inputText: string): ValidationResult {
        const result = new ValidationResult();
        const max = this.maxLength;
        if (max == null || countHalf(inputText) <= max) {
            result.success(inputText);
            return result;
        }
        try {
            result.fail(nts.uk.resource.getMessage('Msg_3512', [this.fieldName, max]), 'Msg_3512');
        } catch {
            result.fail('Max length', 'Msg_3512');
        }
        return result;
    }
}

export function validateRequired(
    value: string,
    fieldName: string,
    required = true,
): ValidationResult {
    return new RequiredValidator(fieldName).validate(value, {required});
}

/** B? m?t global cong khai (window.nts.uk ? ???c registerNtsUkGlobals tham chi?u. Khong ???c xoa) */
export const common_ui_validation_validators = {
    MaxLengthValidator,
    RequiredValidator,
    getConstraint,
    validateRequired,
} as const;
