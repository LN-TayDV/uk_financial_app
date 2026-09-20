function findIdxFullHalf(text: string, max: number, index: number): number {
    let total = 0;
    for (let i = index; i < text.length; i++) {
        const c = text.charCodeAt(i);
        const charLength =
            (0x20 <= c && c <= 0x7e) || (0xff61 <= c && c <= 0xff9f) ? 1 : 2;
        if (charLength + total <= max) {
            total += charLength;
        } else {
            return i;
        }
    }
    return text.length;
}

/** Cắt trong maxLength quy đổi nửa-width */
export function limitText(str: string, maxlength: number, index = 0): string {
    return str.substring(index, findIdxFullHalf(str, maxlength, index));
}

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_text_limit_text = {
    limitText,
} as const;
