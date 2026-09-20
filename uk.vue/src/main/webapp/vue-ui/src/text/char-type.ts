/**
 * Loáº¡i kÃ½ tá»± CharType â€” getCharType / getCharTypeByType
 */
import * as validators from './char-validators';
import {ValidationResult} from '../vue/validation/types';
import {getConstraintFromContext} from '../view-context';
import {viLocale} from '../locale/vi';

export class CharType {
    constructor(
        public viewName: string,
        public width: number,
        public validator: (text: string) => validators.CharProbeResult | boolean,
    ) {
    }

    validate(text: string): ValidationResult {
        const result = new ValidationResult();
        const validateResult = this.validator(text);
        if (validateResult === true || (typeof validateResult === 'object' && validateResult.probe)) {
            result.isValid = true;
            const mid =
                typeof validateResult === 'object' ? validateResult.messageId : '';
            result.errorMessage = mid;
            result.errorCode = mid;
        } else {
            const mid =
                typeof validateResult === 'object' ? validateResult.messageId : 'MsgB_3';
            result.fail(mid, mid);
        }
        return result;
    }

    buildConstraintText(maxLength: number): string {
        return `${this.viewName}${viLocale.constraint.maxCharsSuffix(this.getViewLength(maxLength))}`;
    }

    getViewLength(length: number): number {
        return Math.floor(length / (this.width * 2));
    }
}

const charTypes: Record<string, CharType> = {
    AnyHalfWidth: new CharType(viLocale.constraint.halfWidth, 0.5, validators.allHalf),
    AlphaNumeric: new CharType(viLocale.constraint.alphaNumeric, 0.5, validators.allHalfAlphanumeric),
    Alphabet: new CharType(viLocale.constraint.alphabet, 0.5, validators.allHalfAlphabet),
    Numeric: new CharType(viLocale.constraint.numeric, 0.5, validators.allHalfNumeric),
    Any: new CharType(viLocale.constraint.fullWidth, 1, validators.anyChar),
    Kana: new CharType(viLocale.constraint.kana, 1, validators.allFullKatakana),
    HalfInt: new CharType(viLocale.constraint.halfInt, 0.5, validators.halfInt),
    WorkplaceCode: new CharType(viLocale.constraint.alphaNumeric, 0.5, validators.workplaceCode),
    EmployeeCode: new CharType(viLocale.constraint.alphaNumeric, 0.5, validators.workplaceCode),
    KanaAddress: new CharType(viLocale.constraint.kana, 1, validators.allFullKatakanaAddress),
};

/** Láº¥y CharType tá»« tÃªn primitiveValue */
export function getCharType(primitiveValueName: string): CharType | null {
    const constraint = getConstraintFromContext(primitiveValueName);
    if (!constraint) return null;
    if (primitiveValueName === 'WorkplaceCode' && !constraint.charType) {
        constraint.charType = 'WorkplaceCode';
    } else if (constraint.charType === undefined) {
        constraint.charType = 'Any';
    }
    const charType = charTypes[constraint.charType];
    if (!charType) {
        throw new Error(`invalid charTypeName: ${constraint.charType}`);
    }
    return charType;
}

export function getCharTypeByType(charTypeName: string): CharType {
    const charType = charTypes[charTypeName];
    if (!charType) {
        throw new Error(`invalid charTypeName: ${charTypeName}`);
    }
    return charType;
}

/** Bá» máº·t global cÃ´ng khai (window.nts.uk â€” Ä‘Æ°á»£c registerNtsUkGlobals tham chiáº¿u. KhÃ´ng Ä‘Æ°á»£c xÃ³a) */
export const common_text_char_type = {
    CharType,
    getCharType,
    getCharTypeByType,
} as const;
