/**
 * Định dạng ngày/giờ cơ bản — chuẩn hiển thị vi-VN (dd/MM/yyyy, thứ tiếng Việt)
 */
import * as text from '../text/string-ops';
import * as ntsNumber from '../number';
import {viLocale} from '../locale/vi';

/** Thứ trong tuần — dùng cho dateWeek / dateWeekFull (vi-VN) */
export function formatWeekday(date: Date, style: 'short' | 'full'): string {
    const idx = date.getDay();
    const names = style === 'full' ? viLocale.time.weekdaysFull : viLocale.time.weekdaysShort;
    return names[idx]!;
}

export function formatSeconds(seconds: number, _formatOption = 'h:mm:ss'): string {
    const sec = parseInt(String(seconds), 10);
    const ss = text.padLeft(String(sec % 60), '0', 2);
    const minutes = Math.floor(sec / 60);
    const mm = text.padLeft(String(minutes % 60), '0', 2);
    const hours = ntsNumber.trunc(sec / 60 / 60);
    return 'h:mm:ss'.replace(/h/g, String(hours)).replace(/mm/g, mm).replace(/ss/g, ss);
}

export function formatDate(date: Date, format?: string): string {
    let fmt = format ?? viLocale.time.defaultDisplayPattern;
    const weekdaysFull = viLocale.time.weekdaysFull;
    const weekdaysShort = viLocale.time.weekdaysShort;
    fmt = fmt.replace(/yyyy/g, String(date.getFullYear()));
    fmt = fmt.replace(/yy/g, `0${date.getFullYear() % 100}`.slice(-2));
    fmt = fmt.replace(/MM/g, `0${date.getMonth() + 1}`.slice(-2));
    fmt = fmt.replace(/dd/g, `0${date.getDate()}`.slice(-2));
    if (fmt.indexOf('DDD') !== -1) {
        fmt = fmt.replace('DDD', `(${weekdaysFull[date.getDay()]})`);
    } else if (fmt.indexOf('D') !== -1) {
        fmt = fmt.replace('D', `(${weekdaysShort[date.getDay()]})`);
    }
    fmt = fmt.replace(/hh/g, `0${date.getHours()}`.slice(-2));
    fmt = fmt.replace(/mm/g, `0${date.getMinutes()}`.slice(-2));
    fmt = fmt.replace(/ss/g, `0${date.getSeconds()}`.slice(-2));
    if (fmt.match(/S/g)) {
        const milliSeconds = `00${date.getMilliseconds()}`.slice(-3);
        const len = (fmt.match(/S/g) ?? []).length;
        for (let i = 0; i < len; i++) fmt = fmt.replace(/S/, milliSeconds.substring(i, i + 1));
    }
    return fmt;
}

/** Hiển thị tháng/năm — MM/yyyy (chuẩn VN) */
export function formatYearMonth(yearMonth: number): string {
    return viLocale.time.formatYearMonthNumeric(yearMonth);
}

/**
 * Ánh xạ format logic → dayjs.
 * `date` / `yyyy/mm/dd` = giá trị lưu API; `dd/mm/yyyy` = hiển thị người Việt.
 */
export function getISOFormat(format?: string): string {
    const f = format ?? 'ISO';
    const lower = f.toLowerCase();
    if (lower === 'iso') return 'YYYY-MM-DD[T]HH:mm:ss.SSS[Z]';
    if (lower === 'date' || lower === 'yyyy/mm/dd' || lower === 'yyyymmdd') {
        return viLocale.time.valueDate;
    }
    if (lower === 'dd/mm/yyyy' || lower === 'dd/mm/yy') return viLocale.time.displayDate;
    if (lower === 'yearmonth') return viLocale.time.displayYearMonth;
    if (lower === 'yyyy/mm' || lower === 'yyyymm') return viLocale.time.valueYearMonth;
    if (lower === 'time') return 'HH:mm';
    if (lower === 'datetime') return viLocale.time.displayDateTime;
    if (lower === 'yyyy') return 'YYYY';
    // Chuẩn hóa Y; giữ d/dd cho dateWeek
    return f.replace(/y/g, 'Y');
}

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_time_format_basic = {
    formatDate,
    formatSeconds,
    formatWeekday,
    formatYearMonth,
    getISOFormat,
} as const;
