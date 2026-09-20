/** Thao tÃ¡c chuá»—i â€” tiá»‡n Ã­ch text (port base.web) */

export function padStart(text: string, paddingChar: string, length: number): string {
    let s = text ?? '';
    while (s.length < length) {
        s = paddingChar + s;
    }
    return s;
}

export function padEnd(text: string, paddingChar: string, length: number): string {
    let s = text ?? '';
    while (s.length < length) {
        s += paddingChar;
    }
    return s;
}

export const padLeft = padStart;
export const padRight = padEnd;

export function charPadding(
    text: string,
    paddingChar: string,
    isPadLeft: boolean,
    length: number,
): string {
    return isPadLeft ? padStart(text, paddingChar, length) : padEnd(text, paddingChar, length);
}

export function replaceAll(originalString: string, find: string, replace: string): string {
    return originalString.split(find).join(replace);
}

function findLastContinousIndex(
    originalString: string,
    charSet: string,
    startIndex: number,
    fromStart: boolean,
): number {
    const slice = fromStart
        ? originalString.substring(startIndex, startIndex + charSet.length)
        : originalString.substring(startIndex - charSet.length, startIndex);
    if (slice !== charSet) return startIndex;
    return findLastContinousIndex(
        originalString,
        charSet,
        fromStart ? startIndex + charSet.length : startIndex - charSet.length,
        fromStart,
    );
}

export function removeFromStart(originalString: string, charSet: string): string {
    if (originalString.length === charSet.length) {
        return originalString === charSet ? '' : originalString;
    }
    const i = findLastContinousIndex(originalString, charSet, 0, true);
    return originalString.slice(i);
}

export function removeFromEnd(originalString: string, charSet: string): string {
    if (originalString.length === charSet.length) {
        return originalString === charSet ? '' : originalString;
    }
    const i = findLastContinousIndex(originalString, charSet, originalString.length, false);
    return originalString.slice(0, i);
}

export function formatMsg(formatStr: string, ...args: any[]): string {
    if (typeof args[0] === 'object' && args[0] !== null && !Array.isArray(args[0])) {
        const map = args[0] as Record<string, any>;
        return formatStr.replace(/\{(\w+)}/g, (_, k) => String(map[k] ?? ''));
    }
    let i = 0;
    return formatStr.replace(/\{(\w+)}/g, () => String(args[i++] ?? ''));
}

export function htmlEncode(text: string): string {
    const el = document.createElement('pre');
    el.textContent = text;
    return el.innerHTML;
}

export function toLowerCaseFirst(text: string): string {
    return text.charAt(0).toLowerCase() + text.slice(1);
}

export function toUpperCaseFirst(text: string): string {
    return text.charAt(0).toUpperCase() + text.slice(1);
}

export function toUpperCase(text: string): string {
    return text.replace(/[a-z]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0x20));
}

export function reverseDirection(direction: string): string {
    if (direction === 'left') return 'right';
    if (direction === 'right') return 'left';
    if (direction === 'top') return 'bottom';
    if (direction === 'bottom') return 'top';
    return direction;
}

export function formatCode(
    code: string,
    filldirection: string,
    fillcharacter: string,
    length: number,
): string {
    return filldirection === 'left'
        ? padStart(code, fillcharacter, length)
        : padEnd(code, fillcharacter, length);
}

export function splitOrPadRight(originalString: string, length: number, char = ' '): string {
    if (originalString === undefined || length > originalString.length) {
        return padEnd(originalString ?? '', char, length);
    }
    return originalString.slice(0, length);
}

/** Bá» máº·t global cÃ´ng khai (window.nts.uk â€” Ä‘Æ°á»£c registerNtsUkGlobals tham chiáº¿u. KhÃ´ng Ä‘Æ°á»£c xÃ³a) */
export const common_text_string_ops = {
    charPadding,
    formatCode,
    formatMsg,
    htmlEncode,
    padEnd,
    padLeft,
    padRight,
    padStart,
    removeFromEnd,
    removeFromStart,
    replaceAll,
    reverseDirection,
    splitOrPadRight,
    toLowerCaseFirst,
    toUpperCase,
    toUpperCaseFirst,
} as const;
