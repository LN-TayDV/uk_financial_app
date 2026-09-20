/**
 * PhÃ¢n tÃ­ch ngÃ y/giá» dayjs â€” Æ°u tiÃªn dd/MM/yyyy
 */
import dayjs, {type Dayjs} from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import utc from 'dayjs/plugin/utc';
import {ParseResult} from './parse-result';
import {getISOFormat} from './format-basic';
import {isNullOrEmpty} from '../util/object';
import {syncAjax} from '../request/ajax';
import {viLocale} from '@/locale/vi';

dayjs.extend(utc);
dayjs.extend(customParseFormat);
dayjs.extend(isSameOrBefore);
dayjs.extend(isSameOrAfter);

const DEFAULT_INPUT_FORMAT = [
    'DD/MM/YYYY',
    'D/M/YYYY',
    'YYYY/MM/DD',
    'YYYY-MM-DD',
    'YYYY/M/D',
    'YYYY-M-D',
    'YYYYMMDD',
    'YYYY/M',
    'YYYY/MM',
    'YYYY-MM',
    'YYYY-M',
    'YYYYMM',
    'YYYYM',
    'H:mm',
    'H:mm:ss',
    'Hmm',
    'YYYY',
];

/** Sinh biáº¿n thá»ƒ D/DD, M/MM cho cÃ¹ng separator */
function expandInputFormats(format: string): string[] {
    const parts = format.split(' ');
    const datePart = parts[0] ?? format;
    const hasYear = datePart.includes('Y');
    const hasMonth = datePart.includes('M');
    const hasDay = datePart.includes('D');
    const separator =
        datePart.replace(/Y/g, '').replace(/M/g, '').replace(/D/g, '').charAt(0) || '/';
    const years = hasYear ? ['YYYY', ''] : [''];
    const months = hasMonth ? ['M', 'MM'] : [''];
    const days = hasDay ? ['D', 'DD'] : [''];
    const separators = ['', separator];
    const hasTime = parts.length > 1;
    const result: string[] = [format];

    // dd/MM/yyyy â€” Æ°u tiÃªn biáº¿n thá»ƒ ngÃ y/thÃ¡ng má»™t hoáº·c hai chá»¯ sá»‘
    if (/^D+\/M+\/Y+/i.test(datePart)) {
        result.push('DD/MM/YYYY', 'D/M/YYYY', 'DD/M/YYYY', 'D/MM/YYYY');
    }

    for (const y of years) {
        for (const m of months) {
            for (const d of days) {
                const tokens: string[] = [];
                if (y) tokens.push(y);
                if (m) tokens.push(m);
                if (d) tokens.push(d);
                if (!tokens.length) continue;
                for (const sep of separators) {
                    const joined = tokens.join(sep);
                    result.push(hasTime ? `${joined} ${parts.slice(1).join(' ')}` : joined);
                }
            }
        }
    }
    return [...new Set(result)];
}

function isDateOnlyInput(value: string): boolean {
    return !/[\sT:]/.test(value);
}

function findFormat(format?: string): string[] {
    if (isNullOrEmpty(format)) return DEFAULT_INPUT_FORMAT;
    let fmt = format as string;
    if (fmt === 'yearmonth') fmt = 'YM';
    const unique = [...new Set(fmt.split(''))];
    const formats = DEFAULT_INPUT_FORMAT.filter((df) =>
        unique.some((op: any) => df.indexOf(op) >= 0),
    );
    return formats.length ? formats : DEFAULT_INPUT_FORMAT;
}

export class MomentResult extends ParseResult {
    momentObject: Dayjs;
    min: Dayjs = dayjs.utc('1900/01/01', 'YYYY/MM/DD', true);
    max: Dayjs = dayjs.utc('9999/12/31', 'YYYY/MM/DD', true);
    outputFormat: string;
    msg = '';
    msgID = '';
    params: string[] = [];

    constructor(momentObject: Dayjs, outputFormat?: string) {
        super(momentObject.isValid());
        this.momentObject = momentObject;
        this.outputFormat = getISOFormat(outputFormat);
    }

    succeeded() {
        this.success = true;
    }

    failed(msg?: string) {
        this.msg = msg ?? viLocale.time.invalidFormat;
        this.success = false;
    }

    failedWithMessageId(msgID?: string, params?: string[]) {
        this.msgID = msgID ?? '';
        this.params = params ?? [];
        this.success = false;
    }

    format() {
        if (!this.success) return '';
        return this.momentObject.format(this.outputFormat);
    }

    toValue() {
        if (!this.success) return null;
        return this.momentObject;
    }

    toNumber(outputFormat?: string) {
        if (!this.success) return null;
        const dateFormats = ['YYYY/MM/DD', 'YYYY-MM-DD', 'YYYYMMDD', 'date'];
        const yearMonthFormats = ['YYYY/MM', 'YYYY-MM', 'YYYYMM', 'yearmonth'];
        if (dateFormats.indexOf(outputFormat ?? '') >= 0) {
            return (
                this.momentObject.year() * 10000 +
                (this.momentObject.month() + 1) * 100 +
                this.momentObject.date()
            );
        }
        if (yearMonthFormats.indexOf(outputFormat ?? '') >= 0) {
            return this.momentObject.year() * 100 + (this.momentObject.month() + 1);
        }
        if (outputFormat === 'time') {
            return this.momentObject.hour() * 60 + this.momentObject.minute();
        }
        return parseInt(this.momentObject.format(outputFormat ?? 'YYYYMMDD').replace(/[^\d]/g, ''), 10);
    }

    getMsg() {
        return this.msg;
    }

    getEmsg(name?: string) {
        if (!this.msgID) return this.msg;
        const params = name ? [name, ...this.params] : this.params;
        try {
            return nts.uk.resource.getMessage(this.msgID, params);
        } catch {
            return this.msgID;
        }
    }

    getMsgID() {
        return this.msgID ?? '';
    }
}

export function parseMoment(
    datetime: any,
    outputFormat?: string,
    inputFormat?: string | string[],
): MomentResult {
    const inputFormats: string[] = inputFormat
        ? Array.isArray(inputFormat)
            ? [...new Set(inputFormat.flatMap((f) => expandInputFormats(f)))]
            : expandInputFormats(inputFormat)
        : findFormat(outputFormat);
    const text = String(datetime);
    // NgÃ y khÃ´ng giá»: parse local â€” dayjs.utc gÃ¢y lá»‡ch 1 ngÃ y vá»›i dd/MM/yyyy
    const momentObject = isDateOnlyInput(text)
        ? dayjs(text, inputFormats, true)
        : (dayjs as { utc: (t: string, f: string | string[], strict?: boolean) => ReturnType<typeof dayjs> }).utc(
            text,
            inputFormats,
            true,
        );
    const result = new MomentResult(momentObject, outputFormat);
    if (
        momentObject.isValid() &&
        momentObject.isSameOrBefore(result.max, 'day') &&
        momentObject.isSameOrAfter(result.min, 'day')
    ) {
        result.succeeded();
    } else {
        const parsedFormat = String((momentObject as Dayjs & {
            creationData?: () => { format?: string }
        }).format?.() ?? '');
        const isHasYear =
            (outputFormat?.indexOf('Y') ?? -1) >= 0 || parsedFormat.indexOf('Y') >= 0;
        const isHasMonth =
            (outputFormat?.indexOf('M') ?? -1) >= 0 || parsedFormat.indexOf('M') >= 0;
        const isHasDay =
            (outputFormat?.indexOf('D') ?? -1) >= 0 || parsedFormat.indexOf('D') >= 0;
        if (isHasDay && isHasMonth && isHasYear) {
            result.failedWithMessageId('MsgB_18', [
                result.min.format('YYYY/MM/DD'),
                result.max.format('YYYY/MM/DD'),
            ]);
        } else if (isHasMonth && isHasYear) {
            result.failedWithMessageId('MsgB_19', [
                result.min.format('YYYY/MM'),
                result.max.format('YYYY/MM'),
            ]);
        } else {
            result.failedWithMessageId('MsgB_20', [
                result.min.format('YYYY'),
                result.max.format('YYYY'),
            ]);
        }
    }
    return result;
}

export function formatPattern(
    date: any,
    inputFormat?: string | string[],
    outputFormat?: string,
): string {
    const out = getISOFormat(outputFormat);
    // Chuá»—i rá»—ng â†’ dÃ¹ng defaultInputFormat
    const inf = inputFormat
        ? (Array.isArray(inputFormat) ? inputFormat : inputFormat)
        : DEFAULT_INPUT_FORMAT;
    return dayjs(date as string, inf).format(out);
}

export async function today(): Promise<Dayjs> {
    try {
        const res = await syncAjax('com', 'server/time/today/');
        return dayjs.utc(String(res), 'YYYY/MM/DD');
    } catch {
        return dayjs.utc();
    }
}

export async function now(): Promise<Dayjs> {
    try {
        const res = await syncAjax('com', 'server/time/now/');
        return dayjs.utc(String(res));
    } catch {
        return dayjs.utc();
    }
}

/** Bá» máº·t global cÃ´ng khai (window.nts.uk â€” Ä‘Æ°á»£c registerNtsUkGlobals tham chiáº¿u. KhÃ´ng Ä‘Æ°á»£c xÃ³a) */
export const common_time_dayjs_parse = {
    MomentResult,
    formatPattern,
    now,
    parseMoment,
    today,
} as const;
