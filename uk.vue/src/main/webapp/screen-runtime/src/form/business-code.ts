/**
 * SET/MD â€” entity = `id` (random PK) + `code` (mÃ£ UI zero-pad).
 * UI chá»‰ hiá»‡n `code` (nhÃ£n domain); grid primaryKey / select = `id`.
 */

export const DEFAULT_BUSINESS_CODE_PAD = 5;

/** PK ká»¹ thuáº­t â€” random/UUID; khÃ´ng hiá»ƒn thá»‹ lÃ m mÃ£. */
export function newEntityId(): string {
    const c = typeof globalThis !== 'undefined' ? (globalThis as {crypto?: Crypto}).crypto : undefined;
    if (c && typeof c.randomUUID === 'function') return c.randomUUID();
    return `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 11)}`;
}

/** Parse pháº§n sá»‘ cá»§a mÃ£ (`00012` â†’ 12; `KB-3` â†’ 3). */
export function parseBusinessCodeNumber(code: string): number {
    const digits = String(code ?? '').replace(/\D/g, '');
    if (!digits) return 0;
    const n = Number.parseInt(digits, 10);
    return Number.isFinite(n) ? n : 0;
}

export function formatBusinessCode(n: number, pad = DEFAULT_BUSINESS_CODE_PAD): string {
    const safe = Number.isFinite(n) && n > 0 ? Math.floor(n) : 1;
    return String(safe).padStart(pad, '0');
}

/** max(code)+1 zero-pad â€” dÃ¹ng khi ThÃªm trÃªn SET master. */
export function nextBusinessCode(
    codes: Iterable<string>,
    pad = DEFAULT_BUSINESS_CODE_PAD,
): string {
    let max = 0;
    for (const c of codes) {
        const n = parseBusinessCodeNumber(c);
        if (n > max) max = n;
    }
    return formatBusinessCode(max + 1, pad);
}
