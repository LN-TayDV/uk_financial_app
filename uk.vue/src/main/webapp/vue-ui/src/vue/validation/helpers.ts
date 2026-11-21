/**
 * base.web validation.ts ? checkCharType / autoConvertText
 */
import {countHalf, isNullOrEmpty as textIsEmpty} from '../../text/count-half';
import * as text from '../../text/string-ops';
import * as kana from '../../text/kana';
import {CharType} from '../../text/char-type';
import {isNullOrUndefined} from '../../util/object';
import type {ConstraintLike} from './validators';
import {ValidationResult} from './types';
import {viLocale} from '@/locale/vi';

/** Ten hi?n th? t??ng ???ng toBeResource */
export const VIEW_ALPHA_NUMERIC = viLocale.constraint.alphaNumeric;
export const VIEW_KATAKANA = viLocale.constraint.kana;
export const VIEW_KANA = viLocale.constraint.kana;
export const VIEW_ALPHABET = viLocale.constraint.alphabet;

export interface CharTypeValidatorHost {
    name: string;
    constraint?: ConstraintLike | null;
}

export function autoConvertText(inputText: string, charType: CharType): string {
    if (charType.viewName === VIEW_ALPHA_NUMERIC) {
        return text.toUpperCase(inputText);
    }
    if (charType.viewName === VIEW_KATAKANA) {
        return kana.oneByteKatakanaToTwoByte(inputText);
    }
    if (charType.viewName === VIEW_KANA) {
        return kana.hiraganaToKatakana(kana.oneByteKatakanaToTwoByte(inputText));
    }
    return inputText;
}

export function checkCharType(
    host: CharTypeValidatorHost,
    inputText: string,
    charType: CharType | null | undefined,
): ValidationResult {
    const result = new ValidationResult();
    if (isNullOrUndefined(charType)) {
        result.success(inputText);
        return result;
    }
    const converted = autoConvertText(inputText, charType);
    const validateResult = charType.validate(converted);
    if (!validateResult.isValid) {
        try {
            result.fail(
                nts.uk.resource.getMessage(validateResult.errorMessage, [
                    host.name,
                    !isNullOrUndefined(host.constraint) && host.constraint?.maxLength != null
                        ? host.constraint.maxLength
                        : 9999,
                ]),
                validateResult.errorCode,
            );
        } catch {
            result.fail(validateResult.errorMessage, validateResult.errorCode);
        }
        return result;
    }
    result.success(converted);
    return result;
}

export function checkRequired(
    name: string,
    inputText: string,
    required?: boolean,
): ValidationResult | null {
    if (!textIsEmpty(inputText)) return null;
    if (required !== undefined && required === false) {
        const ok = new ValidationResult();
        ok.success(inputText);
        return ok;
    }
    const result = new ValidationResult();
    try {
        result.fail(nts.uk.resource.getMessage('MsgB_1', [name]), 'MsgB_1');
    } catch {
        result.fail('Required', 'MsgB_1');
    }
    return result;
}

export function checkMaxLength(
    name: string,
    inputText: string,
    constraint: ConstraintLike | null | undefined,
    msgId: string,
): ValidationResult | null {
    if (!constraint?.maxLength || countHalf(inputText) <= constraint.maxLength) return null;
    const result = new ValidationResult();
    try {
        result.fail(nts.uk.resource.getMessage(msgId, [name, constraint.maxLength]), msgId);
    } catch {
        result.fail('Max length', msgId);
    }
    return result;
}

export function checkExpression(
    inputText: string,
    constraint: ConstraintLike | null | undefined,
    option?: { isCheckExpression?: boolean },
    failMsg = 'This field is not valid with pattern!',
): ValidationResult | null {
    if (isNullOrUndefined(option) || option.isCheckExpression !== true) return null;
    if (!constraint?.stringExpression) return null;
    if (!constraint.stringExpression.test(inputText)) {
        const result = new ValidationResult();
        result.fail(failMsg, '');
        return result;
    }
    return null;
}

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_ui_validation_helpers = {
    VIEW_ALPHABET,
    VIEW_ALPHA_NUMERIC,
    VIEW_KANA,
    VIEW_KATAKANA,
    autoConvertText,
    checkCharType,
    checkExpression,
    checkMaxLength,
    checkRequired,
} as const;
