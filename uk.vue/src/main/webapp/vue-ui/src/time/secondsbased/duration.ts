/**
 * base.web secondsbased_duration.ts
 */
import * as text from '../../text/string-ops';
import * as ntsNumber from '../../number';
import {ParseResult} from '../parse-result';

export class ResultParseSecondsBasedDuration extends ParseResult {
    minus = false;
    hours = 0;
    minutes = 0;
    seconds = 0;
    msg = 'MsgB_17';

    constructor(
        success: boolean,
        minus?: boolean,
        hours?: number,
        minutes?: number,
        seconds?: number,
        msg?: string,
    ) {
        super(success);
        if (minus !== undefined) this.minus = minus;
        if (hours !== undefined) this.hours = hours;
        if (minutes !== undefined) this.minutes = minutes;
        if (seconds !== undefined) this.seconds = seconds;
        if (msg) this.msg = msg;
    }

    static succeeded(minus: boolean, hours: number, minutes: number, seconds: number) {
        return new ResultParseSecondsBasedDuration(true, minus, hours, minutes, seconds);
    }

    static failed() {
        return new ResultParseSecondsBasedDuration(false);
    }

    format() {
        if (!this.success) return '';
        return `${this.minus ? '-' : ''}${this.hours}:${text.padLeft(String(this.minutes), '0', 2)}:${text.padLeft(String(this.seconds), '0', 2)}`;
    }

    toValue() {
        if (!this.success) return NaN;
        return (this.minus ? -1 : 1) * (this.hours * 3600 + this.minutes * 60 + this.seconds);
    }

    getMsg() {
        return this.msg;
    }
}

export function parseString(source: string): ResultParseSecondsBasedDuration {
    if (source.indexOf('-') === 0) {
        return ResultParseSecondsBasedDuration.failed();
    }
    let hourPart: number;
    let minutePart: number;
    let secondPart: number;

    if (source.indexOf(':') !== -1) {
        const parts = source.split(':');
        if (parts.length !== 3) return ResultParseSecondsBasedDuration.failed();
        hourPart = Math.abs(Number(parts[0]));
        minutePart = Number(parts[1]);
        secondPart = Number(parts[2]);
        if (
            !ntsNumber.isNumber(hourPart, false) ||
            !ntsNumber.isNumber(minutePart, false) ||
            !ntsNumber.isNumber(secondPart, false)
        ) {
            return ResultParseSecondsBasedDuration.failed();
        }
    } else {
        const integerized = Number(source);
        if (Number.isNaN(integerized)) return ResultParseSecondsBasedDuration.failed();
        const regularized = Math.abs(integerized);
        if (!ntsNumber.isNumber(regularized, false)) return ResultParseSecondsBasedDuration.failed();
        hourPart = Math.floor(regularized / 10000);
        minutePart = Math.floor((regularized % 10000) / 100);
        secondPart = regularized % 100;
    }
    if (minutePart >= 60 || secondPart >= 60) return ResultParseSecondsBasedDuration.failed();
    return ResultParseSecondsBasedDuration.succeeded(false, hourPart, minutePart, secondPart);
}

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_time_secondsbased_duration = {
    ResultParseSecondsBasedDuration,
    parseString,
} as const;
