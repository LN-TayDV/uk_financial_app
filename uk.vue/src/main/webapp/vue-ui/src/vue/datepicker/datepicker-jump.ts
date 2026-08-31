/**
 * datepicker-ko-ext addTime ? khong ph? thu?c jQuery (cho nut jump Vue)
 */
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

dayjs.extend(customParseFormat);

const YMD_FORMAT = 'YYYY/MM/DD';
const YM_FORMAT = 'YYYY/MM';
const Y_FORMAT = 'YYYY';

/** C?ng t??ng ???ng KO DatePickerNormalizer.addTime */
export function computeDateJump(
    current: string | Date | null | undefined,
    delta: number,
    isoFormat: string,
): string | null {
    const text: string =
        current instanceof Date
            ? dayjs(current).format(isoFormat)
            : String(current ?? '').trim();
    if (!text) {
        return null;
    }

    if (isoFormat === YMD_FORMAT) {
        const d = dayjs(text, YMD_FORMAT, true);
        if (!d.isValid()) {
            return null;
        }
        return d.add(delta, 'day').format(YMD_FORMAT);
    }

    if (isoFormat === YM_FORMAT) {
        const d = dayjs(text, YM_FORMAT, true);
        if (!d.isValid()) {
            return null;
        }
        return d.add(delta, 'month').format(YM_FORMAT);
    }

    if (isoFormat === Y_FORMAT) {
        const d = dayjs(text, Y_FORMAT, true);
        if (!d.isValid()) {
            return null;
        }
        let year = d.year() + delta;
        if (year < 1900) {
            year = 9999;
        } else if (year > 9999) {
            year = 1900;
        }
        return d.year(year).format(Y_FORMAT);
    }

    const d = dayjs(text, isoFormat, true);
    if (!d.isValid()) {
        return null;
    }
    return d.add(delta, 'day').format(isoFormat);
}

export const common_ui_datepicker_datepicker_jump = {
    computeDateJump,
} as const;
