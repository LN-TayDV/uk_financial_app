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

/** Tương thích namespace nts.uk.time — ưu tiên vi-VN; japanEra cho dữ liệu niên hiệu Nhật legacy */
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

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_time_index = {
    minutesBased,
    secondsBased,
    time,
} as const;
