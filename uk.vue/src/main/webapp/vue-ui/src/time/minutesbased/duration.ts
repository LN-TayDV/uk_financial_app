/**
 * base.web minutesbased_duration.ts
 */
import * as text from '../../text/string-ops';
import * as ntsNumber from '../../number';
import {ParseResult} from '../parse-result';

export const MINUTES_IN_DAY = 24 * 60;

export class ResultParseMinutesBasedDuration extends ParseResult {
    minus = false;
    hours = 0;
    minutes = 0;
    msg = 'MsgB_15';

    constructor(success: boolean, minus?: boolean, hours?: number, minutes?: number, msg?: string) {
        super(success);
        if (minus !== undefined) this.minus = minus;
        if (hours !== undefined) this.hours = hours;
        if (minutes !== undefined) this.minutes = minutes;
        if (msg) this.msg = msg;
    }

    static succeeded(minus: boolean, hours: number, minutes: number) {
        return new ResultParseMinutesBasedDuration(true, minus, hours, minutes);
    }

    static failed() {
        return new ResultParseMinutesBasedDuration(false);
    }

    format() {
        if (!this.success) return '';
        return `${this.minus ? '-' : ''}${this.hours}:${text.padLeft(String(this.minutes), '0', 2)}`;
    }

    toValue() {
        if (!this.success) return NaN;
        return (this.minus ? -1 : 1) * (this.hours * 60 + this.minutes);
    }

    getMsg() {
        return this.msg;
    }
}

export function parseString(source: string): ResultParseMinutesBasedDuration {
    const isNegative = source.indexOf('-') === 0;
    let hourPart: number;
    let minutePart: number;

    if (source.indexOf(':') !== -1) {
        const parts = source.split(':');
        if (parts.length !== 2) return ResultParseMinutesBasedDuration.failed();
        hourPart = Math.abs(Number(parts[0]));
        minutePart = Number(parts[1]);
        if (!ntsNumber.isNumber(hourPart, false) || !ntsNumber.isNumber(minutePart, false)) {
            return ResultParseMinutesBasedDuration.failed();
        }
    } else {
        const integerized = Number(source);
        if (Number.isNaN(integerized)) return ResultParseMinutesBasedDuration.failed();
        const regularized = Math.abs(integerized);
        if (!ntsNumber.isNumber(regularized, false)) return ResultParseMinutesBasedDuration.failed();
        hourPart = Math.floor(regularized / 100);
        minutePart = regularized % 100;
    }
    if (!Number.isFinite(hourPart) || !Number.isFinite(minutePart)) {
        return ResultParseMinutesBasedDuration.failed();
    }
    if (minutePart >= 60) return ResultParseMinutesBasedDuration.failed();
    return ResultParseMinutesBasedDuration.succeeded(isNegative, hourPart, minutePart);
}

export interface DurationMinutesBasedTime {
    asMinutes: number;
    isNegative: boolean;
    minutePart: number;
    minutePartText: string;
    asHoursDouble: number;
    asHoursInt: number;
    text: string;
    formatById: (formatId?: string) => string;
    format: () => string;
}

export function create(timeAsMinutes: number): DurationMinutesBasedTime {
    if (!Number.isFinite(timeAsMinutes)) throw new Error(`invalid value: ${timeAsMinutes}`);
    const isNegative = timeAsMinutes < 0;
    const asHoursDouble = timeAsMinutes / 60;
    const asHoursInt = ntsNumber.trunc(asHoursDouble);
    const minutePart = Math.abs(timeAsMinutes) % 60;
    const minutePartText = text.padLeft(String(minutePart), '0', 2);
    const txt = `${isNegative ? '-' : ''}${asHoursInt}:${minutePartText}`.replace(/^-{1,}/g, '-');
    return {
        asMinutes: timeAsMinutes,
        isNegative,
        minutePart,
        minutePartText,
        asHoursDouble,
        asHoursInt,
        text: txt,
        formatById: () => txt,
        format: () => txt,
    };
}

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_time_minutesbased_duration = {
    MINUTES_IN_DAY,
    ResultParseMinutesBasedDuration,
    create,
    parseString,
} as const;
