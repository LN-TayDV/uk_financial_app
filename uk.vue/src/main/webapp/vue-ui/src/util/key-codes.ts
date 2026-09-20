/** Hằng key code (tương đương base.web lib/nittsu/util.ts) */
export const KeyCodes = {
    Tab: 9,
    Enter: 13,
    Ctrl: 17,
    NotValueKeys: [
        9, 16, 17, 18, 19, 20, 27, 33, 34, 35, 36, 37, 38, 39, 40,
        91, 92, 111, 112, 113, 114, 115, 116, 117, 118, 119, 120, 121, 122, 123, 144, 145,
    ],
} as const;

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_util_key_codes = {
    KeyCodes,
} as const;
