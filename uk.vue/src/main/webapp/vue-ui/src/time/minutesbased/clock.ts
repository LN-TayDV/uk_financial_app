/**
 * base.web minutesbased_clock.ts
 */
import * as text from '../../text/string-ops';
import * as ntsNumber from '../../number';
import {MINUTES_IN_DAY} from './duration';
import {viLocale} from '../../locale/vi';

export enum DayAttr {
    THE_PREVIOUS_DAY = 0,
    THE_PRESENT_DAY = 1,
    THE_NEXT_DAY = 2,
    TWO_DAY_LATER = 3,
}

export namespace DayAttrNs {
    export function toText(dayAttr: DayAttr): string {
        switch (dayAttr) {
            case DayAttr.THE_PREVIOUS_DAY:
                return viLocale.dayAttr.previousDay;
            case DayAttr.THE_PRESENT_DAY:
                return '';
            case DayAttr.THE_NEXT_DAY:
                return viLocale.dayAttr.nextDay;
            case DayAttr.TWO_DAY_LATER:
                return viLocale.dayAttr.twoDaysLater;
            default:
                return '';
        }
    }

    export function fromDaysOffset(daysOffset: number): DayAttr {
        switch (daysOffset) {
            case -1:
                return DayAttr.THE_PREVIOUS_DAY;
            case 0:
                return DayAttr.THE_PRESENT_DAY;
            case 1:
                return DayAttr.THE_NEXT_DAY;
            case 2:
                return DayAttr.TWO_DAY_LATER;
            default:
                throw new Error(`invalid daysOffset: ${daysOffset}`);
        }
    }
}

export interface ClockMinutesBasedTime {
    asMinutes: number;
    isNegative: boolean;
    daysOffset: number;
    hourPart: number;
    minutePart: number;
    minutePartText: string;
    dayAttr: DayAttr;
    clockTextInDay: string;
    formatById: (formatId: 'Clock_Short_HM' | 'ClockDay_Short_HM') => string;
}

export function create(minutesFromZeroOclock: number): ClockMinutesBasedTime;
export function create(daysOffset: number, hourPart: number, minutePart: number): ClockMinutesBasedTime;
export function create(...args: number[]): ClockMinutesBasedTime {
    let timeAsMinutes: number;
    if (args.length === 1) {
        timeAsMinutes = args[0];
    } else {
        timeAsMinutes = args[0] * MINUTES_IN_DAY + args[1] * 60 + args[2];
    }

    const isNegative = timeAsMinutes < 0;
    const positivizedMinutes =
        timeAsMinutes >= 0
            ? timeAsMinutes
            : timeAsMinutes + (1 + Math.floor(-timeAsMinutes / MINUTES_IN_DAY)) * MINUTES_IN_DAY;

    const daysOffset = ntsNumber.trunc(
        isNegative ? (timeAsMinutes + 1) / MINUTES_IN_DAY - 1 : timeAsMinutes / MINUTES_IN_DAY,
    );

    const hourPart = Math.floor((positivizedMinutes % MINUTES_IN_DAY) / 60);
    const minutePart = positivizedMinutes % 60;
    const minutePartText = text.padLeft(String(Math.floor(minutePart)), '0', 2);
    const dayAttr = DayAttrNs.fromDaysOffset(daysOffset);
    const clockTextInDay = `${hourPart}:${minutePartText}`;

    const shortHm = () => {
        const sign = daysOffset < 0 ? '-' : '';
        const hours = daysOffset < 0 ? hourPart : daysOffset * 24 + hourPart;
        return `${sign}${hours}:${minutePartText}`;
    };

    return {
        asMinutes: timeAsMinutes,
        isNegative,
        daysOffset,
        hourPart,
        minutePart,
        minutePartText,
        dayAttr,
        clockTextInDay,
        formatById: (id) =>
            id === 'ClockDay_Short_HM' ? `${DayAttrNs.toText(dayAttr)}${clockTextInDay}` : shortHm(),
    };
}

/** Bá» máº·t global cÃ´ng khai (window.nts.uk â€” Ä‘Æ°á»£c registerNtsUkGlobals tham chiáº¿u. KhÃ´ng Ä‘Æ°á»£c xÃ³a) */
export const common_time_minutesbased_clock = {
    DayAttr,
    DayAttrNs,
    create,
} as const;
