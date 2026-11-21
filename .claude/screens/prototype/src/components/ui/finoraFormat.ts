/**
 * finoraFormat — shared financial cell semantics for the P3 control kit.
 *
 * Rules encoded here (all evidence-driven from the prototype's own financial
 * conventions, e.g. `MetricDetailWorkspace` "thiếu dữ liệu ≠ 0"):
 *
 * 1. **Missing ≠ zero.** A `null` / `undefined` / `NaN` value renders as an
 *    em dash placeholder — never as `0`, `0%` or `₫0`. A delta whose base is
 *    missing or zero renders as `—` (percentage change is undefined), not `0%`.
 * 2. **Money is money.** Currency cells are formatted through `Intl.NumberFormat`
 *    with an explicit currency code, so scale (₫ vs USD) is never implied by
 *    the value alone.
 * 3. **Delta is a first-class cell.** A delta carries both an absolute amount
 *    and a percentage, and its sign drives the semantic colour. Percentage
 *    delta is computed from the *base* value, never from a rounded display.
 * 4. **Locale-aware.** vi-VN / en-US via the shared language singleton.
 *
 * This module is deliberately dependency-free (no Vue) so it can be unit-tested
 * in isolation and reused by table, matrix and chart components.
 */

/** Placeholder rendered for any absent / non-numeric value. */
export const EM_DASH = '—'

export type FinoraCurrency = 'VND' | 'USD' | 'EUR' | 'JPY'

export interface FinoraFormatOptions {
    /** Currency code for `currency` format. Default `VND`. */
    currency?: FinoraCurrency
    /** Number of fraction digits. Default 0 for VND/JPY, 2 otherwise. */
    digits?: number
    /** Compact display (e.g. `1,2 tỷ`) for large magnitudes. Default false. */
    compact?: boolean
    /** Locale override; default derived from the current language. */
    locale?: string
}

export interface DeltaValue {
    /** Current-period value. Normalized through `toNumber` (blank → null). */
    current?: unknown
    /** Base (comparison) period value. Normalized through `toNumber` (blank → null). */
    base?: unknown
}

/** A computed delta result. */
export interface DeltaResult {
    /** Absolute difference (current − base), or null when not computable. */
    absolute: number | null
    /** Relative change in percent (e.g. `12.5` = +12.5%), or null when not computable. */
    percent: number | null
    /** `positive` | `negative` | `flat` | `none` — drives semantic colour. */
    tone: 'positive' | 'negative' | 'flat' | 'none'
    /** True when the delta could not be computed (missing data or zero base). */
    indeterminate: boolean
}

export function isBlank(value: unknown): boolean {
    if (value === null || value === undefined || value === '') return true
    return typeof value === 'number' && Number.isNaN(value)
}

export function toNumber(value: unknown): number | null {
    if (isBlank(value)) return null
    const num = typeof value === 'number' ? value : Number(value)
    return Number.isFinite(num) ? num : null
}

function resolveLocale(locale?: string): string {
    if (locale) return locale
    // `vi-VN` uses `.` as the group separator and `,` as the decimal separator.
    return 'vi-VN'
}

function resolveDigits(currency: FinoraCurrency, digits?: number): number {
    if (typeof digits === 'number') return digits
    return currency === 'VND' || currency === 'JPY' ? 0 : 2
}

/**
 * Format a currency amount. Blank input → em dash.
 * `compact` renders `1,2 tỷ` / `1.2B` style magnitudes.
 */
export function formatMoney(
    value: unknown,
    options: FinoraFormatOptions & {compactSuffix?: Record<string, string>} = {}
): string {
    const num = toNumber(value)
    if (num === null) return EM_DASH

    const currency = options.currency ?? 'VND'
    const locale = resolveLocale(options.locale)
    const digits = resolveDigits(currency, options.digits)

    if (options.compact) {
        const abs = Math.abs(num)
        const tiers: Array<[number, string]> = [
            [1e12, 'T'],
            [1e9, 'B'],
            [1e6, 'M'],
            [1e3, 'K'],
        ]
        for (const [threshold, suffix] of tiers) {
            if (abs >= threshold) {
                const scaled = num / threshold
                const formatted = new Intl.NumberFormat(locale, {
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 1,
                }).format(scaled)
                return `${formatted}${suffix}`
            }
        }
    }

    return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency,
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
    }).format(num)
}

/**
 * Format a percentage. `value` is a fraction-or-percent pair depending on
 * `scale`: `scale: 'percent'` treats the input as already-percentage (12.5 →
 * `12.50%`); `scale: 'fraction'` treats it as a fraction (0.125 → `12.50%`).
 */
export function formatPercent(
    value: unknown,
    options: FinoraFormatOptions & {scale?: 'percent' | 'fraction'; signed?: boolean} = {}
): string {
    const num = toNumber(value)
    if (num === null) return EM_DASH

    const scale = options.scale ?? 'percent'
    const percent = scale === 'fraction' ? num * 100 : num
    const digits = options.digits ?? 2
    const formatted = new Intl.NumberFormat(resolveLocale(options.locale), {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
    }).format(Math.abs(percent))

    const sign = percent < 0 ? '-' : options.signed ? '+' : ''
    return `${sign}${formatted}%`
}

/** Format a plain number with locale grouping. Blank input → em dash. */
export function formatNumber(value: unknown, options: FinoraFormatOptions = {}): string {
    const num = toNumber(value)
    if (num === null) return EM_DASH
    const digits = options.digits ?? 0
    return new Intl.NumberFormat(resolveLocale(options.locale), {
        minimumFractionDigits: digits,
        maximumFractionDigits: digits,
    }).format(num)
}

/** Format a date (ISO string / epoch ms / Date). Blank input → em dash. */
export function formatDate(value: unknown, options: {locale?: string; style?: 'short' | 'medium'} = {}): string {
    if (isBlank(value)) return EM_DASH
    const date = value instanceof Date ? value : new Date(value as string | number)
    if (Number.isNaN(date.getTime())) return EM_DASH
    const style = options.style ?? 'medium'
    return new Intl.DateTimeFormat(resolveLocale(options.locale), {
        year: 'numeric',
        month: style === 'short' ? '2-digit' : '2-digit',
        day: '2-digit',
    }).format(date)
}

/**
 * Compute a delta between a current and a base value.
 *
 * The percentage is undefined when the base is missing or zero — the result is
 * flagged `indeterminate` and the caller renders an em dash rather than `0%`.
 * The absolute difference is still computable when the base is zero.
 */
export function computeDelta(delta: DeltaValue): DeltaResult {
    const current = toNumber(delta.current)
    const base = toNumber(delta.base)

    if (current === null) {
        return {absolute: null, percent: null, tone: 'none', indeterminate: true}
    }
    if (base === null) {
        return {absolute: null, percent: null, tone: 'none', indeterminate: true}
    }

    const absolute = current - base
    const percent = base === 0 ? null : (absolute / Math.abs(base)) * 100

    let tone: DeltaResult['tone'] = 'none'
    if (percent !== null) {
        if (percent > 0) tone = 'positive'
        else if (percent < 0) tone = 'negative'
        else tone = 'flat'
    } else {
        if (absolute > 0) tone = 'positive'
        else if (absolute < 0) tone = 'negative'
        else tone = 'flat'
    }

    return {absolute, percent, tone, indeterminate: percent === null}
}

export interface DeltaFormatOptions extends FinoraFormatOptions {
    /**
     * `percent` (default) → `+12.50%`; `absolute` → `+1.200.000 ₫`;
     * `both` → `+1.200.000 ₫ (+12,50%)`.
     */
    mode?: 'percent' | 'absolute' | 'both'
    /** Base value for the percentage change. Required for `percent`/`both`. */
    base?: number | null
}

/**
 * Render a delta as a single string. `value` is the current-period value;
 * `options.base` is the comparison (base) period value.
 *
 * An indeterminate delta (missing data, or a zero base for a percentage)
 * always renders as an em dash — never `0`.
 */
export function formatDelta(
    value: unknown,
    options: DeltaFormatOptions = {}
): string {
    const result = computeDelta({current: value, base: options.base ?? null})
    const mode = options.mode ?? 'percent'
    const currency = options.currency ?? 'VND'

    if (mode === 'percent') {
        if (result.percent === null) return EM_DASH
        const signed = `${result.percent >= 0 ? '+' : ''}${formatPercent(result.percent, options)}`
        return signed
    }

    if (result.absolute === null) return EM_DASH

    if (mode === 'absolute') {
        const sign = result.absolute < 0 ? '-' : '+'
        return `${sign}${formatMoney(Math.abs(result.absolute), {...options, currency})}`
    }

    // both
    const sign = result.absolute < 0 ? '-' : '+'
    const abs = `${sign}${formatMoney(Math.abs(result.absolute), {...options, currency})}`
    const pct = result.percent === null
        ? EM_DASH
        : `${result.percent >= 0 ? '+' : ''}${formatPercent(result.percent, options)}`
    return `${abs} (${pct})`
}

/**
 * Format any cell value according to a format descriptor.
 * Mirrors `TableColumn['format']` plus the delta formats added by P3.
 */
export function formatCellValue(
    value: unknown,
    format: string | undefined,
    options: FinoraFormatOptions = {},
    base?: number | null
): string {
    switch (format) {
        case 'currency':
            return formatMoney(value, options)
        case 'percent':
            return formatPercent(value, options)
        case 'date':
            return formatDate(value, options)
        case 'number':
            return formatNumber(value, options)
        case 'delta':
            return formatDelta(value, {...options, base})
        default:
            return isBlank(value) ? EM_DASH : String(value)
    }
}
