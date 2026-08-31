import * as duration from './duration';

export const secondsBased = {duration};

export {duration};

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_time_secondsbased_index = {
    duration,
    secondsBased,
} as const;
