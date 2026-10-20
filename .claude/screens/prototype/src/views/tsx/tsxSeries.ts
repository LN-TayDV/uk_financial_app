/**
 * tsxSeries — Logic dùng chung cho 3 màn phân tích: TSX-002a · TSX-002b · TSX-003a.
 *
 * Mọi màn đều dựng chuỗi chỉ tiêu từ **cùng một** nguồn:
 *   `POST /api/v1/insight/dupont` · `POST /api/v1/insight/roic` · `POST /api/v1/insight/zscore`
 *
 * ⚠ **Thang đo không thống nhất giữa các pack** — đây là điểm bẫy thật của nhóm TSX:
 *   - `dupont.roe`         → **phân số** (0.0929)      [công thức #30 trả thẳng tích]
 *   - `dupont.profitMargin`→ **phân số** (0.1114)
 *   - `dupont.assetTurnover` / `equityMultiplier` → **hệ số lần**
 *   - `roic.roicPct` / `spreadPct` → **phần trăm** (backend đã nhân 100)
 *   - `zscore.z`           → số thập phân
 *   → Mỗi dòng mang `scale` riêng; UI **phải** nhân `scale` trước khi hiển thị.
 */

import type {DupontPoint, RoicPoint, ZScorePoint} from '@/services/tsxFixtures'

export type TsxUnit = '%' | 'x' | 'money' | 'score'

export interface TsxMetricRow {
    /** Mã chỉ tiêu theo catalog formula (#30 · #234 · …). */
    code: string
    /** Nhãn đã dịch của màn đang dùng. */
    label: string
    unit: TsxUnit
    /** Hệ số quy đổi sang đơn vị hiển thị. */
    scale: number
    /** Giá trị theo `periodIds` — `null` = kỳ thiếu pack. */
    values: (number | null)[]
    /** Giá trị cuối cùng có dữ liệu. */
    latest: number | null
    /** Δ% so kỳ trước — `null` khi mẫu số = 0 hoặc kỳ trước thiếu. */
    deltaPct: number | null
    /** Mã công thức để mở thẻ Explain (T4) — rỗng nếu chưa có thẻ. */
    explainCode: string
}

export type TsxRowSource = 'dupont' | 'roic' | 'zscore'

export interface TsxRowDef {
    code: string
    unit: TsxUnit
    scale: number
    source: TsxRowSource
    field: string
    explainCode: string
}

/** Danh sách dòng chỉ tiêu — thứ tự hiển thị cố định cho cả 3 màn phân tích. */
export const TSX_ROW_DEFS: TsxRowDef[] = [
    {code: '#30.1', unit: '%', scale: 100, source: 'dupont', field: 'profitMargin', explainCode: ''},
    {code: '#30.2', unit: 'x', scale: 1, source: 'dupont', field: 'assetTurnover', explainCode: ''},
    {code: '#30.3', unit: 'x', scale: 1, source: 'dupont', field: 'equityMultiplier', explainCode: ''},
    {code: '#30', unit: '%', scale: 100, source: 'dupont', field: 'roe', explainCode: '30'},
    {code: '#234', unit: '%', scale: 1, source: 'roic', field: 'roicPct', explainCode: '234'},
    {code: '#233', unit: '%', scale: 1, source: 'roic', field: 'spreadPct', explainCode: '233'},
    {code: '#141', unit: 'money', scale: 1, source: 'roic', field: 'eva', explainCode: '141'},
    {code: '#257', unit: 'score', scale: 1, source: 'zscore', field: 'z', explainCode: ''},
]

export interface BuildSeriesInput {
    periodIds: string[]
    dupont: DupontPoint[]
    roic: RoicPoint[]
    zscore: ZScorePoint[]
    /** Nhãn hiển thị theo mã dòng — do màn cung cấp để giữ đúng namespace i18n. */
    labels: Record<string, string>
}

function toMap(rows: {periodId: string}[], field: string): Map<string, number | null> {
    const map = new Map<string, number | null>()
    for (const row of rows) {
        const raw = (row as unknown as Record<string, unknown>)[field]
        map.set(row.periodId, typeof raw === 'number' ? raw : null)
    }
    return map
}

/** Dựng ma trận chỉ tiêu × kỳ. */
export function buildTsxMetricRows(input: BuildSeriesInput): TsxMetricRow[] {
    return TSX_ROW_DEFS.map(def => {
        const sourceRows: {periodId: string}[] =
            def.source === 'dupont' ? input.dupont : def.source === 'roic' ? input.roic : input.zscore
        const map = toMap(sourceRows, def.field)
        const values = input.periodIds.map(id => map.get(id) ?? null)

        let latest: number | null = null
        for (let i = values.length - 1; i >= 0; i--) {
            if (values[i] !== null) {
                latest = values[i]
                break
            }
        }

        let deltaPct: number | null = null
        if (latest !== null) {
            const idx = values.lastIndexOf(latest)
            const prev = idx > 0 ? values[idx - 1] : null
            if (prev !== null && prev !== 0) {
                deltaPct = ((latest - prev) / Math.abs(prev)) * 100
            }
        }

        return {
            code: def.code,
            label: input.labels[def.code] ?? def.code,
            unit: def.unit,
            scale: def.scale,
            values,
            latest,
            deltaPct,
            explainCode: def.explainCode,
        }
    })
}

/** Δ% giữa 2 kỳ bất kỳ — `null` khi thiếu dữ liệu hoặc mẫu số = 0 (BR-TSX-006). */
export function deltaPctBetween(current: number | null, previous: number | null): number | null {
    if (current === null || previous === null) return null
    if (previous === 0) return null
    return ((current - previous) / Math.abs(previous)) * 100
}

/** CAGR — `(v_end/v_start)^(1/n) − 1`; cần n ≥ 1 và cùng grain (BR-TSX-008). */
export function cagrPct(start: number | null, end: number | null, periods: number): number | null {
    if (start === null || end === null) return null
    if (periods < 1) return null
    if (start <= 0 || end <= 0) return null
    return (Math.pow(end / start, 1 / periods) - 1) * 100
}

/** Chuẩn hoá `periodId` để tìm kỳ cùng kỳ năm trước (YoY). */
export function yoyPeriodId(periodId: string): string | null {
    const quarter = /^(\d{4})-Q([1-4])$/.exec(periodId)
    if (quarter) return `${Number(quarter[1]) - 1}-Q${quarter[2]}`
    const month = /^(\d{4})-(\d{2})$/.exec(periodId)
    if (month) return `${Number(month[1]) - 1}-${month[2]}`
    const year = /^(\d{4})$/.exec(periodId)
    if (year) return String(Number(year[1]) - 1)
    return null
}

/** Số kỳ giữa 2 mốc theo grain quý (dùng cho CAGR 3 năm). */
export function quarterDistance(from: string, to: string): number | null {
    const a = /^(\d{4})-Q([1-4])$/.exec(from)
    const b = /^(\d{4})-Q([1-4])$/.exec(to)
    if (!a || !b) return null
    return (Number(b[1]) - Number(a[1])) * 4 + (Number(b[2]) - Number(a[2]))
}

// ═══════════════════════════════════════════════════════════════
// Deep-link — truyền bộ lọc giữa màn cha và màn con
// ═══════════════════════════════════════════════════════════════

/**
 * Đọc query param của route hiện tại.
 *
 * ⚠ Bộ lọc của nhóm TSX **không** nằm trong store toàn cục — deep-link phải tự đủ,
 *   và màn con có thể được mở độc lập. Xem `TSX_SCREEN_SYSTEM_DESIGN.md` §2.2.
 *   Vì vậy màn cha truyền `?from=&to=&metrics=` và màn con đọc lại từ URL.
 */
export function currentQuery(): Record<string, string> {
    const router = (
        globalThis as {
            __VUE_ROUTER__?: {currentRoute?: {value?: {query?: Record<string, unknown>}}}
        }
    ).__VUE_ROUTER__
    const query = router?.currentRoute?.value?.query ?? {}
    const out: Record<string, string> = {}
    for (const [key, raw] of Object.entries(query)) {
        const value = Array.isArray(raw) ? raw[0] : raw
        if (typeof value === 'string' && value !== '') out[key] = value
    }
    return out
}

/**
 * Áp dụng dải kỳ từ query param.
 *
 * - Query không có `from`/`to` → dùng **toàn bộ** dải khả dụng.
 * - Query có giá trị không nằm trong `available` → bỏ qua giá trị đó (fallback về mặc định).
 */
export function applyRangeFromQuery(
    available: string[],
): {from: string; to: string} {
    const query = currentQuery()
    const first = available[0] ?? ''
    const last = available[available.length - 1] ?? ''
    const from = query.from && available.includes(query.from) ? query.from : first
    const to = query.to && available.includes(query.to) ? query.to : last
    return {from, to}
}

/** Đọc danh sách mã chỉ tiêu từ query param `metrics` (phân tách bằng dấu phẩy). */
export function metricsFromQuery(): string[] {
    const raw = currentQuery().metrics
    if (!raw) return []
    return raw
        .split(',')
        .map(code => code.trim())
        .filter(code => code !== '')
}

