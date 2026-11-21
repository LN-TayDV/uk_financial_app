/**
 * Kiểm tra loại ký tự — probe + messageId (port base.web char validators)
 */
import {countHalf} from './count-half';

export interface CharProbeResult {
    probe: boolean;
    messageId: string;
}

const regexp = {
    allHalfNumeric: /^\d*$/,
    allHalfAlphabet: /^[a-zA-Z]*$/,
    allHalfAlphanumeric: /^[a-zA-Z0-9]*$/,
    allHalfKatakanaReg: /^[ｱ-ﾝｧ-ｫｬ-ｮｯｦ ﾞﾟ｡.ｰ､･'-]*$/,
    allFullKatakanaReg: /^[ァ-ー　。．ー、・'－ヴヽヾ]*$/,
    allHiragana: /^[ぁ-ん　ー ]*$/,
    workplaceCode: /^[a-zA-Z0-9_-]{1,10}$/,
    employeeCode: /^[a-zA-Z0-9 ]*$/,
};

export function anyChar(_text: string): CharProbeResult {
    return {probe: true, messageId: 'MsgB_3'};
}

export function allHalfNumeric(text: string): CharProbeResult {
    return {probe: regexp.allHalfNumeric.test(text), messageId: 'MsgB_5'};
}

export function allHalfAlphabet(text: string): CharProbeResult {
    return {probe: regexp.allHalfAlphabet.test(text), messageId: 'NO_MESSAGE'};
}

export function allHalfAlphanumeric(text: string): CharProbeResult {
    return {probe: regexp.allHalfAlphanumeric.test(text), messageId: 'MsgB_6'};
}

export function allHalfKatakana(text: string): CharProbeResult {
    return {probe: regexp.allHalfKatakanaReg.test(text), messageId: 'NO_MESSAGE'};
}

export function allFullKatakana(text: string): CharProbeResult {
    return {probe: regexp.allFullKatakanaReg.test(text), messageId: 'MsgB_7'};
}

export function allHalf(text: string): CharProbeResult {
    return {probe: text.length === countHalf(text), messageId: 'MsgB_4'};
}

export function allHiragana(text: string): CharProbeResult {
    return {probe: regexp.allHiragana.test(text), messageId: 'NO_MESSAGE'};
}

export function allKatakana(text: string): CharProbeResult {
    return {probe: regexp.allFullKatakanaReg.test(text), messageId: 'NO_MESSAGE'};
}

export function halfInt(text: string): CharProbeResult {
    const val = parseFloat(text);
    const probe = !Number.isNaN(val) && (val * 2) % 1 === 0;
    return {probe, messageId: 'MsgB_14'};
}

export function workplaceCode(text: string): CharProbeResult {
    return {probe: regexp.workplaceCode.test(text), messageId: 'MsgB_6'};
}

export function employeeCode(text: string): CharProbeResult {
    return {probe: regexp.employeeCode.test(text), messageId: 'MsgB_6'};
}

export function allFullKatakanaAddress(_text: string): CharProbeResult {
    return {probe: true, messageId: 'MsgB_3'};
}

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_text_char_validators = {
    allFullKatakana,
    allFullKatakanaAddress,
    allHalf,
    allHalfAlphabet,
    allHalfAlphanumeric,
    allHalfKatakana,
    allHalfNumeric,
    allHiragana,
    allKatakana,
    anyChar,
    employeeCode,
    halfInt,
    workplaceCode,
} as const;
