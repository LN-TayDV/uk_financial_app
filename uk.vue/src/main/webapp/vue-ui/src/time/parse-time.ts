/**
 * PhÃ¢n tÃ­ch giá»/phÃºt â€” Ä‘á»‹nh dáº¡ng 24h (H:mm)
 */
import * as text from '../text/string-ops';
import * as ntsNumber from '../number';
import {ParseResult} from './parse-result';

export class ResultParseTime extends ParseResult {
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
        return new ResultParseTime(true, minus, hours, minutes);
    }

    static failed() {
        return new ResultParseTime(false);
    }

    format() {
        if (!this.success) return '';
        return `${this.minus ? '-' : ''}${this.hours}:${text.padLeft(String(this.minutes), '0', 2)}`;
    }

    toValue() {
        if (!this.success) return 0;
        return (this.minus ? -1 : 1) * (this.hours * 60 + this.minutes);
    }

    getMsg() {
        return this.msg;
    }
}

export function parseTime(time: any, isMinutes?: boolean): ResultParseTime {
    if (time === undefined || time === null) return ResultParseTime.failed();
    let s = isMinutes
        ? (() => {
            const t = Number(time);
            const hoursX = ntsNumber.trunc(t / 60);
            return `${t < 0 && hoursX === 0 ? '-' : ''}${hoursX}${text.padLeft(String(Math.abs(t - hoursX * 60)), '0', 2)}`;
        })()
        : String(time);
    if (
        s.length < 1 ||
        s.split(':').length > 2 ||
        s.split('-').length > 2 ||
        s.lastIndexOf('-') > 0 ||
        (s.length === 1 && !ntsNumber.isNumber(s.charAt(0)))
    ) {
        return ResultParseTime.failed();
    }
    const minusNumber = s.charAt(0) === '-';
    if (minusNumber) s = s.split('-')[1];
    let minutes: string;
    let hours: string;
    if (s.indexOf(':') > -1) {
        const times = s.split(':');
        minutes = times[1];
        hours = times[0];
    } else {
        const truncated = String(ntsNumber.trunc(Number(s)));
        const padded = text.padLeft(truncated, '0', truncated.length > 4 ? truncated.length : 4);
        minutes = padded.slice(-2);
        hours = padded.slice(0, padded.length - 2);
    }
    if (
        !ntsNumber.isNumber(minutes, false) ||
        parseInt(minutes, 10) > 59 ||
        !ntsNumber.isNumber(hours, false)
    ) {
        return ResultParseTime.failed();
    }
    return ResultParseTime.succeeded(minusNumber, parseInt(hours, 10), parseInt(minutes, 10));
}

// @ts-ignore
export class ResultParseTimeWithSecond extends ResultParseTime {
    second = 0;

    constructor(
        success: boolean,
        minus?: boolean,
        hours?: number,
        minutes?: number,
        second?: number,
        msg?: string,
    ) {
        super(success, minus, hours, minutes, msg);
        if (second !== undefined) this.second = second;
    }

    static succeeded(minus: boolean, hours: number, minutes: number, second: number) {
        return new ResultParseTimeWithSecond(true, minus, hours, minutes, second);
    }

    static failed() {
        return new ResultParseTimeWithSecond(false);
    }

    override format() {
        if (!this.success) return '';
        return `${this.minus ? '-' : ''}${this.hours}:${text.padLeft(String(this.minutes), '0', 2)}:${text.padLeft(String(this.second), '0', 2)}`;
    }

    override toValue() {
        if (!this.success) return 0;
        return (this.minus ? -1 : 1) * (this.hours * 3600 + this.minutes * 60 + this.second);
    }
}

export function parseTimeWithSecond(time: any, isMinutes?: boolean): ResultParseTimeWithSecond {
    if (time === undefined || time === null) return ResultParseTimeWithSecond.failed();
    let s = String(time);
    if (isMinutes) {
        const t = Number(time);
        const totalMinuteX = ntsNumber.trunc(t / 60);
        const secondX = ntsNumber.trunc(t % 60);
        const minuteX = ntsNumber.trunc(totalMinuteX % 60);
        const hoursX = ntsNumber.trunc(totalMinuteX / 60);
        s = `${t < 0 ? '-' : ''}${hoursX}:${text.padLeft(String(minuteX), '0', 2)}:${text.padLeft(String(secondX), '0', 2)}`;
    }
    if (
        s.length < 1 ||
        s.split(':').length > 3 ||
        s.split('-').length > 2 ||
        s.lastIndexOf('-') > 0 ||
        (s.length === 1 && !ntsNumber.isNumber(s.charAt(0)))
    ) {
        return ResultParseTimeWithSecond.failed();
    }
    const minusNumber = s.charAt(0) === '-';
    if (minusNumber) s = s.split('-')[1];
    let seconds: string;
    let minutes: string;
    let hours: string;
    if (s.indexOf(':') > -1) {
        const times = s.split(':');
        seconds = times[2] ?? '0';
        minutes = times[1];
        hours = times[0];
    } else {
        const truncated = String(ntsNumber.trunc(Number(s)));
        const padded = text.padLeft(truncated, '0', truncated.length > 6 ? truncated.length : 6);
        const mAS = padded.slice(-4);
        seconds = mAS.slice(-2);
        minutes = mAS.slice(0, 2);
        hours = padded.slice(0, padded.length - 4);
    }
    if (
        !ntsNumber.isNumber(minutes, false) ||
        parseInt(minutes, 10) > 59 ||
        !ntsNumber.isNumber(hours, false) ||
        !ntsNumber.isNumber(seconds, false) ||
        parseInt(seconds, 10) > 59
    ) {
        return ResultParseTimeWithSecond.failed();
    }
    return ResultParseTimeWithSecond.succeeded(
        minusNumber,
        parseInt(hours, 10),
        parseInt(minutes, 10),
        parseInt(seconds, 10),
    );
}

/** Bá» máº·t global cÃ´ng khai (window.nts.uk â€” Ä‘Æ°á»£c registerNtsUkGlobals tham chiáº¿u. KhÃ´ng Ä‘Æ°á»£c xÃ³a) */
export const common_time_parse_time = {
    ResultParseTime,
    ResultParseTimeWithSecond,
    parseTime,
    parseTimeWithSecond,
} as const;
