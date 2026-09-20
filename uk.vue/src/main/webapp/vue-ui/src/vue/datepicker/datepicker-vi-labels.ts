/**
 * Sá»­a nhÃ£n lá»‹ch @chenfengyuan/datepicker cho vi-VN.
 * Stock ghÃ©p `${thÃ¡ng} ${nÄƒm}${yearSuffix}` â†E"ThÃ¡ng 6 2026 nÄƒm" (sai ngá»¯ phÃ¡p).
 */
import {DATEPICKER_LANGUAGE} from './datepicker-locale';
import {viLocale} from '@/locale/vi';
import type {NtsDatepickerJQueryInstance} from './load-datepicker';

interface DatepickerInstance {
    options?: { language?: string };
    viewDate?: Date;
    $monthCurrent?: NtsDatepickerJQueryInstance;
    $yearCurrent?: NtsDatepickerJQueryInstance;
    $yearsCurrent?: NtsDatepickerJQueryInstance;
}

export function applyVietnamesePickerLabels($input: NtsDatepickerJQueryInstance, fiscalYear = false): void {
    const dp = $input.data('datepicker') as DatepickerInstance | undefined;
    if (!dp?.options || dp.options.language !== DATEPICKER_LANGUAGE) {
        return;
    }

    const viewDate = dp.viewDate;
    if (!(viewDate instanceof Date) || Number.isNaN(viewDate.getTime())) {
        return;
    }

    const month = viewDate.getMonth() + 1;
    const year = viewDate.getFullYear();

    if (dp.$monthCurrent?.length) {
        dp.$monthCurrent.html(viLocale.datepicker.formatMonthYear(month, year));
    }
    if (dp.$yearCurrent?.length) {
        dp.$yearCurrent.html(viLocale.datepicker.formatYear(year, fiscalYear));
    }
    if (dp.$yearsCurrent?.length) {
        const raw = String(dp.$yearsCurrent.html() ?? '').trim();
        const range = raw.match(/(\d{4})\D+(\d{4})/);
        if (range) {
            dp.$yearsCurrent.html(
                viLocale.datepicker.formatYearRange(Number(range[1]), Number(range[2])),
            );
        } else if (/^\d{4}/.test(raw)) {
            dp.$yearsCurrent.html(viLocale.datepicker.formatYear(year, fiscalYear));
        }
    }
}

export const common_ui_datepicker_vi_labels = {
    applyVietnamesePickerLabels,
} as const;
