/**
 * Kiá»ƒm tra loáº¡i kÃ½ tá»± â€” probe + messageId (port base.web char validators)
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
    allHalfKatakanaReg: /^[ï½±-ï¾ï½§-ï½«ï½¬-ï½®ï½¯ï½¦ ï¾žï¾Ÿï½¡.ï½°ï½¤ï½¥'-]*$/,
    allFullKatakanaReg: /^[ã‚¡-ãƒ¼ã€€ã€‚ï¼Žãƒ¼ã€ãƒ»'ï¼ãƒ´ãƒ½ãƒ¾]*$/,
    allHiragana: /^[ã-ã‚“ã€€ãƒ¼ ]*$/,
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

/** Bá» máº·t global cÃ´ng khai (window.nts.uk â€” Ä‘Æ°á»£c registerNtsUkGlobals tham chiáº¿u. KhÃ´ng Ä‘Æ°á»£c xÃ³a) */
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
