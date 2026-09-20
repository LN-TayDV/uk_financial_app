/** Tương đương text.ts countHalf */

export function countHalf(text: string): number {
    let count = 0;
    for (let i = 0; i < (text || '').length; i++) {
        const c = text.charCodeAt(i);
        if ((0x20 <= c && c <= 0x7e) || (0xff61 <= c && c <= 0xff9f)) {
            count += 1;
        } else {
            count += 2;
        }
    }
    return count;
}

export function isNullOrEmpty(text: string | null | undefined): boolean {
    return text === null || text === undefined || text === '';
}

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_text_count_half = {
    countHalf,
    isNullOrEmpty,
} as const;
