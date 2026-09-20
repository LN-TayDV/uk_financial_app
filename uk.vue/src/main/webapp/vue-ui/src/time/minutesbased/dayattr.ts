/**
 * base.web minutesbased_withdayattr.ts â€” ca lÃ m viá»‡c theo ngÃ y (nhÃ£n tiáº¿ng Viá»‡t)
 */
import {MINUTES_IN_DAY, parseString as parseDuration} from './duration';
import * as clock from './clock';
import {viLocale} from '../../locale/vi';

export enum DayAttr {
    THE_PREVIOUS_DAY = 0,
    THE_PRESENT_DAY = 1,
    THE_NEXT_DAY = 2,
    TWO_DAY_LATER = 3,
}

function getDayAttrText(dayAttr: DayAttr): string {
    switch (dayAttr) {
        case DayAttr.THE_PREVIOUS_DAY:
            return viLocale.dayAttr.previousDay;
        case DayAttr.THE_PRESENT_DAY:
            return viLocale.dayAttr.presentDay;
        case DayAttr.THE_NEXT_DAY:
            return viLocale.dayAttr.nextDay;
        case DayAttr.TWO_DAY_LATER:
            return viLocale.dayAttr.twoDaysLater;
        default:
            throw new Error(`invalid value: ${dayAttr}`);
    }
}

function getDaysOffset(dayAttr: DayAttr): number {
    switch (dayAttr) {
        case DayAttr.THE_PREVIOUS_DAY:
            return -1;
        case DayAttr.THE_PRESENT_DAY:
            return 0;
        case DayAttr.THE_NEXT_DAY:
            return 1;
        case DayAttr.TWO_DAY_LATER:
            return 2;
        default:
            throw new Error(`invalid value: ${dayAttr}`);
    }
}

export class ResultParseTimeWithDayAttr {
    success: boolean;
    asMinutes: number;

    constructor(success: boolean, asMinutes?: number) {
        this.success = success;
        this.asMinutes = asMinutes ?? 0;
    }

    static succeeded(asMinutes: number) {
        return new ResultParseTimeWithDayAttr(true, asMinutes);
    }

    static failed() {
        return new ResultParseTimeWithDayAttr(false);
    }
}

const DAY_ATTR_TEXTS = [
    DayAttr.THE_PREVIOUS_DAY,
    DayAttr.THE_PRESENT_DAY,
    DayAttr.THE_NEXT_DAY,
    DayAttr.TWO_DAY_LATER,
].map((value) => ({value, text: getDayAttrText(value)}));

function cutDayAttrTextIfExists(source: string) {
    const foundAttr = DAY_ATTR_TEXTS.find((e) => source.indexOf(e.text) === 0);
    if (foundAttr) {
        return {
            found: true as const,
            attr: foundAttr.value,
            clockPartText: source.slice(foundAttr.text.length).trimStart(),
        };
    }
    return {found: false as const, clockPartText: source};
}

export function parseString(source: string): ResultParseTimeWithDayAttr {
    const foundAttr = cutDayAttrTextIfExists(source);
    if (foundAttr.found) {
        const daysOffset = getDaysOffset(foundAttr.attr);
        const parsedAsDuration = parseDuration(foundAttr.clockPartText);
        if (!parsedAsDuration.success) return ResultParseTimeWithDayAttr.failed();
        return ResultParseTimeWithDayAttr.succeeded(
            parsedAsDuration.toValue() + MINUTES_IN_DAY * daysOffset,
        );
    }
    const parsedAsDuration = parseDuration(source);
    if (!parsedAsDuration.success) return ResultParseTimeWithDayAttr.failed();
    if (parsedAsDuration.minus) {
        const asClock = -parsedAsDuration.toValue() - MINUTES_IN_DAY;
        if (asClock >= 0) return ResultParseTimeWithDayAttr.failed();
        return ResultParseTimeWithDayAttr.succeeded(asClock);
    }
    return ResultParseTimeWithDayAttr.succeeded(parsedAsDuration.toValue());
}

export interface TimeWithDayAttr extends clock.ClockMinutesBasedTime {
    dayAttr: DayAttr;
    fullText: string;
    shortText: string;
}

function getDayAttrFromDaysOffset(daysOffset: number): DayAttr {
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

export function create(minutesFromZeroOclock: number): TimeWithDayAttr {
    const c = clock.create(minutesFromZeroOclock);
    const dayAttr = getDayAttrFromDaysOffset(c.daysOffset);
    const fullText = viLocale.time.formatDayAttrWithClock(getDayAttrText(dayAttr), c.clockTextInDay);
    return {
        ...c,
        dayAttr,
        fullText,
        shortText: c.formatById('Clock_Short_HM'),
    };
}

/** Khá»Ÿi táº¡o sau khi Ä‘á»‹nh nghÄ©a enum (trÃ¡nh TDZ do thá»© tá»± náº¡p module) */
export const MAX_VALUE = create(4319);
export const MIN_VALUE = create(-720);

/** Bá» máº·t global cÃ´ng khai (window.nts.uk â€” Ä‘Æ°á»£c registerNtsUkGlobals tham chiáº¿u. KhÃ´ng Ä‘Æ°á»£c xÃ³a) */
export const common_time_minutesbased_dayattr = {
    DayAttr,
    MAX_VALUE,
    MIN_VALUE,
    ResultParseTimeWithDayAttr,
    create,
    parseString,
} as const;
