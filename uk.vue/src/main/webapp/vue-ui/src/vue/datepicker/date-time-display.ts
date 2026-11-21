/** date-time-ko-ext */
import dayjs from 'dayjs';
import {byId} from '@/time/format-by-id';
import {VI_DATE_DISPLAY_FORMAT} from './datepicker-config';

export type TimeDisplayType =
    | 'timewd'
    | 'duration'
    | 'timepoint'
    | 'ClockDay_Short_HM'
    | 'Clock_Short_HM';

export function formatDateDisplay(date: Date | string | null | undefined, format: string = VI_DATE_DISPLAY_FORMAT): string {
    if (date == null || date === '') {
        return '';
    }
    return dayjs(date).format(format);
}

export function formatTimeDisplay(value: number | null | undefined, type?: TimeDisplayType): string {
    if (value == null) {
        return '';
    }
    const t: TimeDisplayType = type ?? 'timepoint';
    if (t === 'timewd' || t === 'ClockDay_Short_HM') {
        return byId('ClockDay_Short_HM', value);
    }
    if (t === 'duration' || t === 'Clock_Short_HM') {
        return byId('Clock_Short_HM', value);
    }
    return byId('Time_Short_HM', value);
}

export const common_ui_datepicker_date_time_display = {
    formatDateDisplay,
    formatTimeDisplay,
} as const;