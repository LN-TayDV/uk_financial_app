export * from './duration';
export * from './parse-result';
export * from './parse-time';
export * from './format-basic';
export {byId, format as timeFormatById} from './format-by-id';
export type {FormatId} from './format-by-id';
export * from './dayjs-parse';
export * from './japan-era';
export {minutesBased} from './minutesbased';
export {secondsBased} from './secondsbased';

import * as formatById from './format-by-id';
import {minutesBased} from './minutesbased';
import {secondsBased} from './secondsbased';
import * as parseTime from './parse-time';
import * as formatBasic from './format-basic';
import * as dayjsParse from './dayjs-parse';
import * as japanEra from './japan-era';

/** TÆ°Æ¡ng thÃ­ch namespace nts.uk.time â€” Æ°u tiÃªn vi-VN; japanEra cho dá»¯ liá»‡u niÃªn hiá»‡u Nháº­t legacy */
export const time = {
    ...parseTime,
    ...formatBasic,
    parseMoment: dayjsParse.parseMoment,
    formatPattern: dayjsParse.formatPattern,
    today: dayjsParse.today,
    now: dayjsParse.now,
    ...japanEra,
    format: formatById.format,
    minutesBased,
    secondsBased,
};

/** Bá» máº·t global cÃ´ng khai (window.nts.uk â€” Ä‘Æ°á»£c registerNtsUkGlobals tham chiáº¿u. KhÃ´ng Ä‘Æ°á»£c xÃ³a) */
export const common_time_index = {
    minutesBased,
    secondsBased,
    time,
} as const;
