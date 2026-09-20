/**
 * base.web ui/validation.ts ? ?S Validator ?N???X
 */
import {countHalf} from '../../text/count-half';
import {isNullOrEmpty, isNullOrUndefined} from '../../util/object';
import * as text from '../../text/string-ops';
import * as kana from '../../text/kana';
import * as ntsNumber from '../../number';
import {CharType, getCharType, getCharTypeByType} from '../../text/char-type';
import * as ukTime from '../../time';
import {
    checkCharType,
    checkExpression,
    checkMaxLength,
    checkRequired,
    VIEW_ALPHA_NUMERIC,
    VIEW_ALPHABET,
    VIEW_KANA,
    VIEW_KATAKANA,
} from './helpers';
import {type ConstraintLike, getConstraint} from './validators';
import type {IValidator, ValidationOption} from './types';
import {ValidationResult} from './types';

function msg(id: string, params?: any[]): string {
    try {
        return nts.uk.resource.getMessage(id, params);
    } catch {
        return id;
    }
}

/** @Msg ó message ID for validator constraint override */
function resolveConstraintMsgId(constraint: ConstraintLike | null | undefined, defaultId: string): string {
    return constraint?.messageId ?? defaultId;
}

/** ?R?[?h?n???? */
abstract class AbstractCodeValidator implements IValidator {
    constraint: ConstraintLike | null | undefined;
    charType: CharType | null;
    required?: boolean;
    protected abstract maxLengthMsgId: string;
    protected abstract charTypeFailMsgId: string;
    protected charTypeFailParams?: () => any[];

    constructor(
        public name: string,
        primitiveValueName: string,
        public option?: ValidationOption & { required?: boolean },
    ) {
        this.constraint = getConstraint(primitiveValueName);
        this.charType = getCharType(primitiveValueName);
        this.required = option?.required;
    }

    validate(inputText: string, opt?: ValidationOption): ValidationResult {
        const req = checkRequired(this.name, inputText, this.required);
        if (req) return req;

        let textVal = inputText;
        const ct = checkCharType(this, textVal, this.charType);
        if (!ct.isValid) {
            const maxLength = this.constraint?.maxLength ?? 9999;
            const params = this.charTypeFailParams?.() ?? [this.name, maxLength];
            const errId = resolveConstraintMsgId(this.constraint, this.charTypeFailMsgId);
            ct.fail(msg(errId, params), errId);
            return ct;
        }
        textVal = String(ct.parsedValue ?? textVal);

        const maxFail = checkMaxLength(
            this.name,
            textVal,
            this.constraint,
            resolveConstraintMsgId(this.constraint, this.maxLengthMsgId),
        );
        if (maxFail) return maxFail;

        const exprFail = checkExpression(textVal, this.constraint, opt);
        if (exprFail) return exprFail;

        const ok = new ValidationResult();
        ok.success(textVal);
        return ok;
    }
}

export class DepartmentCodeValidator extends AbstractCodeValidator {
    protected maxLengthMsgId = 'Msg_3512';
    protected charTypeFailMsgId = 'Msg_3512';
}

export class TaskCodeValidator extends AbstractCodeValidator {
    protected maxLengthMsgId = 'Msg_3858';
    protected charTypeFailMsgId = 'Msg_3858';

    override validate(inputText: string, opt?: ValidationOption): ValidationResult {
        return super.validate(text.toUpperCase(inputText), opt);
    }

    protected charTypeFailParams = () => {
        try {
            return [nts.uk.resource.getText('KMT001_18'), this.constraint?.maxLength];
        } catch {
            return [this.name, this.constraint?.maxLength];
        }
    };
}

export class WorkplaceCodeValidator implements IValidator {
    name: string;
    constraint: ConstraintLike | null | undefined;
    charType: CharType | null;
    required?: boolean;

    constructor(name: string, primitiveValueName: string, option?: ValidationOption & { required?: boolean }) {
        this.name = name;
        this.constraint = getConstraint(primitiveValueName);
        this.charType = getCharType(primitiveValueName);
        this.required = option?.required;
    }

    validate(inputText: string, option?: ValidationOption): ValidationResult {
        const req = checkRequired(this.name, inputText, this.required);
        if (req) return req;
        let result = checkCharType(this, inputText, this.charType);
        if (!result.isValid) return result;
        inputText = String(result.parsedValue ?? inputText);
        if (this.constraint?.maxLength && countHalf(inputText) > this.constraint.maxLength) {
            result.fail(msg(result.errorMessage, [this.name, this.constraint.maxLength]), result.errorCode);
            return result;
        }
        const expr = checkExpression(inputText, this.constraint, option);
        if (expr) return expr;
        result.success(inputText);
        return result;
    }
}

export class PostCodeValidator extends AbstractCodeValidator {
    protected maxLengthMsgId = 'Msg_1424';
    protected charTypeFailMsgId = 'Msg_1424';

    override validate(inputText: string, option?: ValidationOption): ValidationResult {
        const req = checkRequired(this.name, inputText, this.required);
        if (req) return req;
        let result = checkCharType(this, inputText, this.charType);
        if (!result.isValid) return result;
        inputText = String(result.parsedValue ?? inputText);
        if (this.constraint?.maxLength && countHalf(inputText) > this.constraint.maxLength) {
            result.fail(msg(result.errorMessage, [this.name, this.constraint.maxLength]), result.errorCode);
            return result;
        }
        if (option?.isCheckExpression && this.constraint?.stringExpression && !this.constraint.stringExpression.test(inputText)) {
            result.fail(msg('Msg_1424', [this.name]), 'Msg_1424');
            return result;
        }
        result.success(inputText);
        return result;
    }
}

export class PunchCardNoValidator implements IValidator {
    name: string;
    constraint: ConstraintLike | null | undefined;
    charType: CharType | null;
    required?: boolean;

    constructor(name: string, primitiveValueName: string, option?: ValidationOption & { required?: boolean }) {
        this.name = name;
        this.constraint = getConstraint(primitiveValueName);
        this.charType = getCharType(primitiveValueName);
        this.required = option?.required;
    }

    validate(inputText: string, option?: ValidationOption): ValidationResult {
        const req = checkRequired(this.name, inputText, this.required);
        if (req) return req;
        if (option?.isCheckExpression && this.constraint?.stringExpression && !this.constraint.stringExpression.test(inputText)) {
            const r = new ValidationResult();
            r.fail(msg('Msg_1285', [this.name]), 'Msg_1285');
            return r;
        }
        let result = checkCharType(this, inputText, this.charType);
        if (!result.isValid) return result;
        inputText = String(result.parsedValue ?? inputText);
        if (this.constraint?.maxLength && countHalf(inputText) > this.constraint.maxLength) {
            result.fail(msg(result.errorMessage, [this.name, this.constraint.maxLength]), result.errorCode);
            return result;
        }
        result.success(inputText);
        return result;
    }
}

export class EmployeeCodeValidator implements IValidator {
    name: string;
    constraint: ConstraintLike | null | undefined;
    charType: CharType;
    options: { required?: boolean };

    constructor(name: string, options?: { required?: boolean }) {
        this.name = name;
        this.constraint = getConstraint('EmployeeCode');
        this.charType = getCharTypeByType('EmployeeCode');
        this.options = options ?? {};
    }

    validate(inputText: string): ValidationResult {
        if (isNullOrEmpty(inputText)) {
            if (this.options.required) {
                const r = new ValidationResult();
                r.fail(msg('MsgB_1', [this.name]), 'MsgB_1');
                return r;
            }
            const ok = new ValidationResult();
            ok.success(inputText);
            return ok;
        }
        let result = checkCharType(this, inputText, this.charType);
        if (!result.isValid) return result;
        inputText = String(result.parsedValue ?? inputText);
        if (this.constraint?.maxLength != null && this.constraint.maxLength < countHalf(inputText)) {
            result.fail(msg(result.errorMessage, [this.name, this.constraint.maxLength]), result.errorCode);
            return result;
        }
        result.success(inputText);
        return result;
    }
}

export class StringValidator implements IValidator {
    name: string;
    constraint: ConstraintLike & { charType?: string; checkInputAny?: boolean };
    charType: CharType | null;
    required: boolean;
    checkInputAny: boolean;

    constructor(name: string, primitiveValueName: string, option?: ValidationOption & { checkInputAny?: boolean }) {
        this.name = name;
        this.constraint = (getConstraint(primitiveValueName) ?? {}) as ConstraintLike & { charType?: string };
        this.charType = getCharType(primitiveValueName);
        this.required = (option?.required ?? false) || !!this.constraint.required;
        this.checkInputAny = (option?.checkInputAny ?? false) || !!this.constraint.checkInputAny;
    }

    validate(inputText: string, option?: ValidationOption): ValidationResult {
        const req = checkRequired(this.name, inputText, this.required);
        if (req) return req;

        let validateResult = new ValidationResult();
        validateResult.success(inputText);

        if (this.charType) {
            if (this.charType.viewName === VIEW_ALPHA_NUMERIC) {
                inputText = text.toUpperCase(inputText);
            } else if (this.charType.viewName === VIEW_KATAKANA) {
                inputText = kana.oneByteKatakanaToTwoByte(inputText);
            } else if (this.charType.viewName === VIEW_KANA) {
                inputText = kana.hiraganaToKatakana(kana.oneByteKatakanaToTwoByte(inputText));
            }
            const vr = this.charType.validate(inputText);
            if (!vr.isValid) {
                const maxLen = this.constraint.maxLength != null
                    ? this.charType.getViewLength(this.constraint.maxLength)
                    : 9999;
                const errId = resolveConstraintMsgId(this.constraint, vr.errorCode);
                const result = new ValidationResult();
                result.fail(msg(errId, [this.name, maxLen]), errId);
                return result;
            }
            validateResult = vr;
        }

        if (this.constraint.maxLength !== undefined) {
            if (!this.checkInputAny && countHalf(inputText) > this.constraint.maxLength) {
                let maxLength = this.constraint.maxLength;
                if (['Any', 'Kana', 'KanaAddress'].includes(this.constraint.charType ?? '')) {
                    maxLength = getCharTypeByType('Any').getViewLength(maxLength);
                }
                const result = new ValidationResult();
                const errId = resolveConstraintMsgId(this.constraint, validateResult.errorCode);
                result.fail(msg(errId, [this.name, maxLength]), errId);
                return result;
            }
            if (this.checkInputAny) {
                const isAnyOrKana = this.constraint.charType === 'Any' || this.constraint.charType === 'Kana';
                const textboxMaxLength = isAnyOrKana
                    ? getCharTypeByType('Any').getViewLength(this.constraint.maxLength)
                    : this.constraint.maxLength;
                let isValid = true;
                if (countHalf(inputText) > this.constraint.maxLength) {
                    isValid = false;
                } else if (isAnyOrKana) {
                    isValid = !(inputText.length > textboxMaxLength);
                }
                if (!isValid) {
                    let maxLength = this.constraint.maxLength;
                    if (isAnyOrKana) maxLength = getCharTypeByType('Any').getViewLength(maxLength);
                    const result = new ValidationResult();
                    const errId = resolveConstraintMsgId(this.constraint, validateResult.errorCode);
                    result.fail(msg(errId, [this.name, maxLength]), errId);
                    return result;
                }
            }
        }

        const expr = checkExpression(inputText, this.constraint, option);
        if (expr) return expr;

        const ok = new ValidationResult();
        ok.success(inputText);
        return ok;
    }
}

export class OutputCellValidator implements IValidator {
    name: string;
    constraint: ConstraintLike & { required?: boolean };
    charType: CharType | null;
    required: boolean;

    constructor(name: string, primitiveValueName: string, option?: ValidationOption) {
        this.name = name;
        this.constraint = (getConstraint(primitiveValueName) ?? {}) as ConstraintLike & { required?: boolean };
        this.charType = getCharType(primitiveValueName);
        this.required = (option?.required ?? false) || !!this.constraint.required;
    }

    validate(inputText: string, option?: ValidationOption): ValidationResult {
        const req = checkRequired(this.name, inputText, this.required);
        if (req) return req;
        let validateResult = new ValidationResult();
        validateResult.success(inputText);
        if (this.charType) {
            if (this.charType.viewName === VIEW_ALPHA_NUMERIC) {
                inputText = text.toUpperCase(inputText);
            }
            const vr = this.charType.validate(inputText);
            if (!vr.isValid) {
                const result = new ValidationResult();
                const maxLen = this.constraint.maxLength != null
                    ? this.charType.getViewLength(this.constraint.maxLength)
                    : 9999;
                result.fail(msg(vr.errorMessage, [this.name, maxLen]), vr.errorCode);
                return result;
            }
            validateResult = vr;
        }
        if (this.constraint.maxLength != null && countHalf(inputText) > this.constraint.maxLength) {
            const result = new ValidationResult();
            result.fail(msg(validateResult.errorMessage, [this.name, this.constraint.maxLength]), validateResult.errorCode);
            return result;
        }
        if (option?.isCheckExpression && this.constraint.stringExpression && !this.constraint.stringExpression.test(inputText)) {
            const result = new ValidationResult();
            result.fail(msg('Msg_2300', [this.name]), 'Msg_2300');
            return result;
        }
        const ok = new ValidationResult();
        ok.success(inputText);
        return ok;
    }
}

export class OutputColumnValidator implements IValidator {
    name: string;
    constraint: ConstraintLike & { required?: boolean };
    charType: CharType | null;
    required: boolean;

    constructor(name: string, primitiveValueName: string, option?: ValidationOption) {
        this.name = name;
        this.constraint = (getConstraint(primitiveValueName) ?? {}) as ConstraintLike & { required?: boolean };
        this.charType = getCharType(primitiveValueName);
        this.required = (option?.required ?? false) || !!this.constraint.required;
    }

    validate(inputText: string): ValidationResult {
        const req = checkRequired(this.name, inputText, this.required);
        if (req) return req;
        if (this.charType) {
            if (this.charType.viewName === VIEW_ALPHABET) {
                inputText = text.toUpperCase(inputText);
            }
            const vr = this.charType.validate(inputText);
            if (!vr.isValid) {
                const result = new ValidationResult();
                const maxLen = this.constraint.maxLength != null
                    ? this.charType.getViewLength(this.constraint.maxLength)
                    : 9999;
                result.fail(msg('Msg_3411', [this.name, maxLen]), 'Msg_3411');
                return result;
            }
        }
        if (this.constraint.maxLength != null && countHalf(inputText) > this.constraint.maxLength) {
            const result = new ValidationResult();
            result.fail(msg('Msg_3411', [this.name, this.constraint.maxLength]), 'Msg_3411');
            return result;
        }
        const ok = new ValidationResult();
        ok.success(inputText);
        return ok;
    }
}

export class NumberValidator implements IValidator {
    name: string;
    constraint: ConstraintLike & { valueType?: string; mantissaMaxLength?: number };
    option: Record<string, any>;

    constructor(name: string, primitiveValueName: string, option: Record<string, any>) {
        this.name = name;
        const fromCtx = getConstraint(primitiveValueName);
        this.constraint = {
            ...(fromCtx ?? {}),
            valueType: fromCtx?.valueType ?? primitiveValueName,
        } as NumberValidator['constraint'];
        this.option = option;
    }

    validate(inputText: string): ValidationResult {
        const result = new ValidationResult();
        let isDecimalNumber = false;
        if (this.option !== undefined) {
            if (isNullOrUndefined(inputText) || String(inputText).trim().length <= 0) {
                if (
                    (this.option.required === true || this.constraint.required === true) &&
                    isNullOrEmpty(this.option.defaultValue as string)
                ) {
                    result.fail(msg('MsgB_1', [this.name]), 'MsgB_1');
                    return result;
                }
                result.success(this.option.defaultValue);
                return result;
            }
            isDecimalNumber = Number(this.option.decimallength) > 0;
            if (this.option.groupseperator) {
                inputText = text.replaceAll(inputText.toString(), this.option.groupseperator, '');
            }
        }
        inputText = inputText.trim();
        const message: { id?: string } = {};
        let validateFail = false;
        let max = 99999999;
        let min = 0;
        let mantissaMaxLength: number | undefined;
        if (this.constraint.valueType === 'HalfInt') {
            if (!ntsNumber.isHalfInt(inputText, message)) validateFail = true;
        } else if (!ntsNumber.isNumber(inputText, isDecimalNumber, undefined, message)) {
            validateFail = true;
        }
        const value = isDecimalNumber
            ? ntsNumber.getDecimal(Number(inputText), Number(this.option.decimallength))
            : parseInt(inputText, 10);
        if (this.constraint.max != null) {
            max = Number(this.constraint.max);
            if (value > max) validateFail = true;
        }
        if (this.constraint.min != null) {
            min = Number(this.constraint.min);
            if (value < min) validateFail = true;
        }
        if (this.constraint.mantissaMaxLength != null) {
            mantissaMaxLength = this.constraint.mantissaMaxLength;
            const parts = inputText.split('.');
            if (parts[1] !== undefined && parts[1].length > mantissaMaxLength) validateFail = true;
        }
        if (!/^-?\d*(\.\d+)?$/.test(inputText)) validateFail = true;

        if (validateFail) {
            const msgId = this.constraint.messageId ?? message.id ?? 'MsgB_8';
            result.fail(msg(msgId, [this.name, min, max, mantissaMaxLength]), msgId);
        } else {
            let formated = value.toString() === '0' ? '0' : text.removeFromStart(inputText, '0');
            if (formated.indexOf('.') >= 0) {
                formated = text.removeFromEnd(formated, '0');
            }
            if (formated.charAt(0) === '.') formated = `0${formated}`;
            if (formated.charAt(formated.length - 1) === '.') {
                formated = formated.slice(0, -1);
            }
            result.success(formated);
        }
        return result;
    }
}

export class SelectionCodeValidator implements IValidator {
    name: string;
    constraint: ConstraintLike & { charType?: string };
    charType: CharType | null;
    required?: boolean;

    constructor(name: string, primitiveValueName: string, option?: ValidationOption & { required?: boolean }) {
        this.name = name;
        this.constraint = (getConstraint(primitiveValueName) ?? {}) as SelectionCodeValidator['constraint'];
        this.charType = getCharType(primitiveValueName);
        this.required = option?.required;
    }

    validate(inputText: string, option?: ValidationOption): ValidationResult {
        const req = checkRequired(this.name, inputText, this.required);
        if (req) return req;

        if (this.constraint && this.constraint.charType !== 'Numeric' && option?.isCheckExpression) {
            if (this.constraint.stringExpression && !this.constraint.stringExpression.test(inputText)) {
                const r = new ValidationResult();
                r.fail(msg('Msg_3869', [this.name, this.constraint.maxLength]), 'Msg_3869');
                return r;
            }
        }
        if (this.constraint?.charType === 'Numeric' && option?.isCheckExpression) {
            if (this.constraint.stringExpression && !this.constraint.stringExpression.test(inputText)) {
                const r = new ValidationResult();
                r.fail(msg('MsgB_8', [this.name, this.constraint.maxLength]), 'MsgB_8');
                return r;
            }
        }

        let result = checkCharType(this, inputText, this.charType);
        if (!result.isValid) return result;
        inputText = String(result.parsedValue ?? inputText);

        if (this.constraint?.maxLength != null && countHalf(inputText) > this.constraint.maxLength) {
            result.fail(msg(result.errorMessage, [this.name, this.constraint.maxLength]), result.errorCode);
            return result;
        }
        result.success(inputText);
        return result;
    }
}

function parseDurationMinutes(maxStr: string) {
    return ukTime.minutesBased.duration.parseString(maxStr);
}

function parseDurationSeconds(maxStr: string) {
    return ukTime.secondsBased.duration.parseString(maxStr);
}

function durationToMinutes(hhmm: string): number {
    const parts = hhmm.split(':');
    return Number(parts[0]) * 60 + Number(parts[1] ?? 0);
}

export class TimeValidator implements IValidator {
    name: string;
    constraint: ConstraintLike & { valueType?: string; required?: boolean };
    outputFormat: string;
    inputFormat: string;
    required: boolean;
    valueType: string;
    mode: string;
    acceptJapaneseCalendar: boolean;
    defaultValue: string;

    constructor(name: string, primitiveValueName: string, option?: Record<string, any>) {
        this.name = name;
        this.constraint = (getConstraint(primitiveValueName) ?? {}) as TimeValidator['constraint'];
        if (option?.min && option?.max) {
            this.constraint.min = String(option.min);
            this.constraint.max = String(option.max);
        }
        this.outputFormat = String(option?.outputFormat ?? '');
        this.inputFormat = String(option?.inputFormat ?? '');
        this.required = Boolean(option?.required) || this.constraint.required === true;
        this.valueType = String(option?.valueType ?? 'string');
        this.mode = String(option?.mode ?? '');
        this.acceptJapaneseCalendar = option?.acceptJapaneseCalendar !== false;
        this.defaultValue = String(option?.defaultValue ?? '');
    }

    validate(inputText: string): ValidationResult {
        const result = new ValidationResult();
        if (isNullOrEmpty(inputText) && !isNullOrEmpty(this.defaultValue)) {
            inputText = this.defaultValue;
        } else if (isNullOrEmpty(inputText)) {
            if (this.required) {
                result.fail(msg('MsgB_1', [this.name]), 'MsgB_1');
                return result;
            }
            result.success(null);
            return result;
        }

        if (this.acceptJapaneseCalendar) {
            inputText = ukTime.convertJapaneseDateToGlobal(inputText);
        }

        if (this.mode === 'time') {
            const isSecondBase = this.outputFormat.indexOf('s') >= 0;
            const mesId = isSecondBase ? 'MsgB_17' : 'MsgB_15';
            const timeParse = isSecondBase
                ? parseDurationSeconds(inputText)
                : parseDurationMinutes(inputText);
            if (timeParse.success) {
                result.success(timeParse.toValue());
            } else {
                result.fail(msg(timeParse.getMsg(), [this.name, this.constraint.min, this.constraint.max]), timeParse.getMsg());
                return result;
            }
            if (this.constraint.max != null) {
                const max = isSecondBase
                    ? parseDurationSeconds(String(this.constraint.max))
                    : parseDurationMinutes(String(this.constraint.max));
                if (timeParse.success && max.toValue() < timeParse.toValue()) {
                    result.fail(msg(mesId, [this.name, this.constraint.min, this.constraint.max]), mesId);
                    return result;
                }
            }
            if (this.constraint.min != null) {
                const min = isSecondBase
                    ? parseDurationSeconds(String(this.constraint.min))
                    : parseDurationMinutes(String(this.constraint.min));
                if (timeParse.success && min.toValue() > timeParse.toValue()) {
                    result.fail(msg(mesId, [this.name, this.constraint.min, this.constraint.max]), mesId);
                    return result;
                }
            }
            return result;
        }

        const isMinuteTime = this.outputFormat === 'time' ? inputText.charAt(0) === '-' : false;
        if (isMinuteTime) inputText = inputText.substring(1);

        const parseResult = ukTime.parseMoment(inputText, this.outputFormat, this.inputFormat || undefined);
        if (parseResult.success) {
            if (this.valueType === 'string') result.success(parseResult.format());
            else if (this.valueType === 'number') result.success(parseResult.toNumber(this.outputFormat));
            else if (this.valueType === 'date') result.success(parseResult.toValue()?.toDate() ?? null);
            else if (this.valueType === 'moment') result.success(parseResult.toValue());
            else result.success(parseResult.format());
        } else {
            result.fail(parseResult.getEmsg(this.name), parseResult.getMsgID());
            return result;
        }

        if (this.outputFormat === 'time') {
            const inputMoment = (parseResult.toNumber(this.outputFormat) as number) * (isMinuteTime ? -1 : 1);
            let minStr: string | undefined;
            let maxStr: string | undefined;
            if (this.constraint.max != null) {
                maxStr = String(this.constraint.max);
                if (durationToMinutes(maxStr) < inputMoment) {
                    result.fail(msg('MsgB_16', [this.name, minStr, maxStr]), 'MsgB_16');
                    return result;
                }
            }
            if (this.constraint.min != null) {
                minStr = String(this.constraint.min);
                if (durationToMinutes(minStr) > inputMoment) {
                    result.fail(msg('MsgB_16', [this.name, minStr, maxStr]), 'MsgB_16');
                    return result;
                }
            }
        }
        return result;
    }
}

export class TimeWithDayValidator implements IValidator {
    name: string;
    constraint: ConstraintLike;
    required: boolean;

    constructor(name: string, primitiveValueName: string, option?: { required?: boolean }) {
        this.name = name;
        this.constraint = (getConstraint(primitiveValueName) ?? {}) as ConstraintLike;
        this.required = option?.required ?? false;
    }

    validate(inputText: string): ValidationResult {
        const result = new ValidationResult();
        if (isNullOrEmpty(inputText)) {
            if (this.required) {
                result.fail(msg('MsgB_1', [this.name]), 'MsgB_1');
                return result;
            }
            result.success('');
            return result;
        }

        let minValue = ukTime.minutesBased.clock.dayattr.MIN_VALUE;
        let maxValue = ukTime.minutesBased.clock.dayattr.MAX_VALUE;

        if (this.constraint.min != null) {
            const minS = ukTime.minutesBased.clock.dayattr.parseString(String(this.constraint.min));
            if (minS.success) {
                minValue = ukTime.minutesBased.clock.dayattr.create(minS.asMinutes);
            }
        }
        if (this.constraint.max != null) {
            const maxS = ukTime.minutesBased.clock.dayattr.parseString(String(this.constraint.max));
            if (maxS.success) {
                maxValue = ukTime.minutesBased.clock.dayattr.create(maxS.asMinutes);
            }
        }

        const parsed = ukTime.minutesBased.clock.dayattr.parseString(inputText);
        if (
            !parsed.success ||
            parsed.asMinutes !== Math.round(parsed.asMinutes) ||
            parsed.asMinutes < minValue.asMinutes ||
            parsed.asMinutes > maxValue.asMinutes
        ) {
            result.fail(msg('MsgB_16', [this.name, minValue.fullText, maxValue.fullText]), 'MsgB_16');
        } else {
            result.success(parsed.asMinutes);
        }
        return result;
    }
}

/** ?O???[?o?????J??iwindow.nts.uk ? registerNtsUkGlobals ???Q??B???s?Åj */
export const common_ui_validation_validators_full = {
    DepartmentCodeValidator,
    EmployeeCodeValidator,
    NumberValidator,
    OutputCellValidator,
    OutputColumnValidator,
    PostCodeValidator,
    PunchCardNoValidator,
    SelectionCodeValidator,
    StringValidator,
    TaskCodeValidator,
    TimeValidator,
    TimeWithDayValidator,
    WorkplaceCodeValidator,
} as const;
