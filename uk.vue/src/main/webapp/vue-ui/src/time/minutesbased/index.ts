/** base.web nts.uk.time.minutesBased */
import * as duration from './duration';
import * as clock from './clock';
import * as dayattr from './dayattr';

export const MINUTES_IN_DAY = duration.MINUTES_IN_DAY;

export const minutesBased = {
    duration,
    clock: {
        ...clock,
        dayattr,
    },
};

export {duration, clock, dayattr};

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_time_minutesbased_index = {
    MINUTES_IN_DAY,
    clock,
    dayattr,
    duration,
    minutesBased,
} as const;
