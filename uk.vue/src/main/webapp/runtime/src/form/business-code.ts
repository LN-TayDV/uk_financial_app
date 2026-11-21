/**
 * SET/MD — entity = `id` (random PK) + `code` (mã UI zero-pad).
 * UI chỉ hiện `code` (nhãn domain); grid primaryKey / select = `id`.
 */

export const DEFAULT_BUSINESS_CODE_PAD = 5;

/** PK kỹ thuật — random/UUID; không hiển thị làm mã. */
export function newEntityId(): string {
    const c = typeof globalThis !== 'undefined' ? (globalThis as {crypto?: Crypto}).crypto : undefined;
    if (c && typeof c.randomUUID === 'function') return c.randomUUID();
    return `id-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 11)}`;
}

/** Parse phần số của mã (`00012` → 12; `KB-3` → 3). */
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

/** max(code)+1 zero-pad — dùng khi Thêm trên SET master. */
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
