/**
 * Mã nghiệp vụ Formula Catalog.
 * Không dùng `#123` trên UI: đó là notation kỹ thuật/dev, không phải code UK.
 */
export function formulaCode(value: number | string | null | undefined): string {
    const n = Number(value);
    if (!Number.isFinite(n) || n < 0) return '—';
    return Math.trunc(n).toString().padStart(6, '0');
}

/** Chuẩn hóa các reference #123 nhúng trong copy legacy thành mã catalog hiển thị. */
export function formatFormulaReferences(value: string | null | undefined): string {
    if (!value) return '';
    return value.replace(/#(\d{1,6})\b/g, (_match, raw: string) => formulaCode(raw));
}
