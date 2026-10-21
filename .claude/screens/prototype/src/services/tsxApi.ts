/**
 * tsxApi — Adapter duy nhất cho nhóm TSX (Phân tích đa kỳ).
 *
 * ⚠ **Không có** router `/api/v1/tsx` ở backend. Nhóm TSX **tiêu thụ** 4 hệ thống có sẵn:
 *   1. `/api/v1/insight/*`  — chuỗi chỉ tiêu theo kỳ + thẻ Explain
 *   2. `/api/v1/formulas/catalog` — catalog chỉ tiêu
 *   3. `/api/v1/sys/period` — period spine (dùng chung SYS-105)
 *   4. `/api/v1/jobs/*`    — job bất đồng bộ
 *   (+ `/api/v1/cf/fx-policy` cho TSX-001b)
 *
 * Chế độ:
 *   - `mock` (mặc định): trả về bản sao contract backend từ `tsxFixtures.ts`.
 *   - `live`: gọi API thật.
 *
 * Bật live (chạy backend + set trước khi mount app):
 *   ;(globalThis as any).__FINORA_TSX_API_MODE__ = 'live'
 *
 * Bằng chứng contract: `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §4.
 */

import {
    MOCK_EXPORT_JOB,
    MOCK_FX_POLICY,
    MOCK_INSIGHT_DUPONT,
    MOCK_INSIGHT_PERIODS,
    MOCK_INSIGHT_ROIC,
    MOCK_INSIGHT_SOURCES,
    MOCK_INSIGHT_ZSCORE,
    MOCK_METRIC_CATALOG,
    MOCK_METRIC_DEFINITIONS_LIST,
    MOCK_PERIOD_SPINE,
    buildMockMetricDetail,
    type DupontPoint,
    type ExplainCard,
    type FxPolicy,
    type InsightImportResult,
    type InsightPeriodStatus,
    type JobDto,
    type MetricCatalog,
    type MetricDefinitionDto,
    type MetricDetailDto,
    type PeriodSpine,
    type RoicPoint,
    type TsxSourceDescriptor,
    type ZScorePoint,
} from '@/services/tsxFixtures'

export type TsxApiMode = 'mock' | 'live'

export const TSX_API_ROOTS = {
    insight: '/api/v1/insight',
    formulas: '/api/v1/formulas',
    sys: '/api/v1/sys',
    jobs: '/api/v1/jobs',
    cf: '/api/v1/cf',
} as const

function resolveMode(): TsxApiMode {
    const g = globalThis as {__FINORA_TSX_API_MODE__?: TsxApiMode}
    return g.__FINORA_TSX_API_MODE__ === 'live' ? 'live' : 'mock'
}

export function tsxApiMode(): TsxApiMode {
    return resolveMode()
}

export function isTsxApiMock(): boolean {
    return resolveMode() === 'mock'
}

function clone<T>(value: T): T {
    return JSON.parse(JSON.stringify(value)) as T
}

/** Overlay in-memory — mô phỏng hành vi PUT của backend (`putFixtureData`). */
const overlay = new Map<string, unknown>()

async function request<T>(
    path: string,
    method: 'GET' | 'POST' | 'PUT',
    body?: unknown,
    mockValue?: () => T,
): Promise<T> {
    if (resolveMode() === 'mock') {
        // Mô phỏng latency mạng để state machine LOADING/SAVING có ý nghĩa.
        await new Promise(resolve => setTimeout(resolve, 150))
        if (method === 'GET' && mockValue) {
            const seeded = overlay.get(path)
            return clone((seeded ?? mockValue()) as T)
        }
        if (mockValue) {
            overlay.set(path, clone(mockValue()))
            return clone(mockValue())
        }
        throw new Error(`[tsxApi] MOCK: không có route "${path}"`)
    }

    const res = await fetch(path, {
        method,
        headers: {'Content-Type': 'application/json'},
        ...(body === undefined ? {} : {body: JSON.stringify(body)}),
    })
    if (!res.ok) {
        throw new Error(`[tsxApi] ${res.status} ${res.statusText} — ${path}`)
    }
    return (await res.json()) as T
}

// ═══════════════════════════════════════════════════════════════
// T2 — Chuỗi chỉ tiêu theo kỳ (POST /api/v1/insight/*)
// ═══════════════════════════════════════════════════════════════

export function getInsightPeriods(orgTaxId?: string): Promise<InsightPeriodStatus[]> {
    return request<InsightPeriodStatus[]>(
        `${TSX_API_ROOTS.insight}/periods`,
        'POST',
        {orgTaxId: orgTaxId ?? null},
        () => MOCK_INSIGHT_PERIODS,
    )
}

export function getDupontRange(params: {
    orgTaxId?: string
    from?: string
    to?: string
}): Promise<DupontPoint[]> {
    return request<DupontPoint[]>(
        `${TSX_API_ROOTS.insight}/dupont`,
        'POST',
        {orgTaxId: params.orgTaxId ?? null, from: params.from ?? null, to: params.to ?? null},
        () => MOCK_INSIGHT_DUPONT.filter(p => inRange(p.periodId, params.from, params.to)),
    )
}

export function getRoicRange(params: {
    orgTaxId?: string
    from?: string
    to?: string
}): Promise<RoicPoint[]> {
    return request<RoicPoint[]>(
        `${TSX_API_ROOTS.insight}/roic`,
        'POST',
        {orgTaxId: params.orgTaxId ?? null, from: params.from ?? null, to: params.to ?? null},
        () => MOCK_INSIGHT_ROIC.filter(p => inRange(p.periodId, params.from, params.to)),
    )
}

export function getZScoreRange(params: {
    orgTaxId?: string
    from?: string
    to?: string
}): Promise<ZScorePoint[]> {
    return request<ZScorePoint[]>(
        `${TSX_API_ROOTS.insight}/zscore`,
        'POST',
        {orgTaxId: params.orgTaxId ?? null, from: params.from ?? null, to: params.to ?? null},
        () => MOCK_INSIGHT_ZSCORE.filter(p => inRange(p.periodId, params.from, params.to)),
    )
}

export function getExplain(params: {
    orgTaxId?: string
    formulaCode?: string
    periodId?: string
}): Promise<ExplainCard> {
    return request<ExplainCard>(
        `${TSX_API_ROOTS.insight}/explain`,
        'POST',
        {
            orgTaxId: params.orgTaxId ?? null,
            formulaCode: params.formulaCode ?? '30',
            periodId: params.periodId ?? null,
        },
        () => buildMockExplain(params.formulaCode ?? '30', params.periodId),
    )
}

// ═══════════════════════════════════════════════════════════════
// T2b — Nguồn dữ liệu ngoài (GET /api/v1/insight/sources)
// ═══════════════════════════════════════════════════════════════

/**
 * Danh mục nguồn dữ liệu ngoài mà backend hỗ trợ (kèm provenance + tham số bắt buộc).
 * Nguồn: `func.app.insight.sources.registry.list_sources()`.
 */
export function getInsightSources(): Promise<TsxSourceDescriptor[]> {
    return request<TsxSourceDescriptor[]>(
        `${TSX_API_ROOTS.insight}/sources`,
        'GET',
        undefined,
        () => MOCK_INSIGHT_SOURCES,
    )
}

/**
 * Nạp dữ liệu thật từ nguồn ngoài — **mở rộng** endpoint `POST /api/v1/insight/bctc/import`
 * bằng khối `source` (không tạo API riêng cho từng nhà cung cấp).
 *
 * Backend: tải dữ liệu → chuẩn hoá về internal code → import qua `importBulk` → trả về
 * `dataStatus` (`real` khi nguồn ngoài thành công) + `warnings` + `unmappedCodes`.
 */
export function importInsightFromSource(params: {
    orgTaxId?: string
    source: {
        sourceId: string
        cik?: string
        maxPeriods?: number
        restated?: boolean
    }
}): Promise<InsightImportResult> {
    return request<InsightImportResult>(
        `${TSX_API_ROOTS.insight}/bctc/import`,
        'POST',
        {
            orgTaxId: params.orgTaxId ?? null,
            source: params.source,
        },
        () => buildMockImportResult(params.source),
    )
}

function buildMockImportResult(source: {sourceId: string; cik?: string}): InsightImportResult {
    return {
        imported: 3,
        skippedCertified: 0,
        gaps: [],
        // ⚠ Chế độ mock **không** tải dữ liệu thật → dữ liệu đang phục vụ vẫn là fixture.
        dataStatus: 'fixture',
        sources: [],
        entityName: 'Alphabet Inc.',
        entityRef: source.cik ?? '0001652044',
        warnings: ['[mock] Chế độ mock không tải dữ liệu thật từ nguồn ngoài.'],
        unmappedCodes: [],
    }
}

// ═══════════════════════════════════════════════════════════════
// T1 — Catalog chỉ tiêu (POST /api/v1/formulas/catalog)
// ═══════════════════════════════════════════════════════════════

export function getMetricDetail(params: {
    orgTaxId?: string
    metricCode: string
    periodId?: string
}): Promise<MetricDetailDto> {
    return request<MetricDetailDto>(
        `${TSX_API_ROOTS.insight}/metric-detail`,
        'POST',
        {
            orgTaxId: params.orgTaxId ?? null,
            metricCode: params.metricCode,
            periodId: params.periodId ?? null,
        },
        () => buildMockMetricDetail(params.metricCode, params.periodId),
    )
}

export function getMetricDefinitions(): Promise<MetricDefinitionDto[]> {
    return request<MetricDefinitionDto[]>(
        `${TSX_API_ROOTS.insight}/metrics`,
        'GET',
        undefined,
        () => MOCK_METRIC_DEFINITIONS_LIST,
    )
}

export function getMetricCatalog(): Promise<MetricCatalog> {
    return request<MetricCatalog>(
        `${TSX_API_ROOTS.formulas}/catalog`,
        'POST',
        {},
        () => MOCK_METRIC_CATALOG,
    )
}

// ═══════════════════════════════════════════════════════════════
// T3 — Period spine (GET/PUT /api/v1/sys/period — dùng chung SYS-105)
// ═══════════════════════════════════════════════════════════════

export function getPeriodSpine(): Promise<PeriodSpine> {
    return request<PeriodSpine>(
        `${TSX_API_ROOTS.sys}/period`,
        'GET',
        undefined,
        () => MOCK_PERIOD_SPINE,
    )
}

/**
 * ⚠ DOMAIN_GAP-TSX-02 — chỉ ghi **tập field của TSX-102** (`grain`, `compareSpan`).
 * `periodId` / `periodLabel` là của SYS-105 → không được ghi từ TSX.
 */
export function updatePeriodSpine(payload: {
    grain: string
    compareSpan: string
}): Promise<PeriodSpine> {
    return request<PeriodSpine>(
        `${TSX_API_ROOTS.sys}/period`,
        'PUT',
        payload,
        () => ({...MOCK_PERIOD_SPINE, ...payload}),
    )
}

// ═══════════════════════════════════════════════════════════════
// T6 — Tỷ giá (GET /api/v1/cf/fx-policy)
// ═══════════════════════════════════════════════════════════════

export function getFxPolicy(): Promise<FxPolicy> {
    return request<FxPolicy>(
        `${TSX_API_ROOTS.cf}/fx-policy`,
        'GET',
        undefined,
        () => MOCK_FX_POLICY,
    )
}

// ═══════════════════════════════════════════════════════════════
// T7 — Job bất đồng bộ (POST /api/v1/jobs/enqueue · GET /api/v1/jobs/{id})
// ═══════════════════════════════════════════════════════════════

export function enqueueExportJob(payload: {
    format: string
    metricCodes: string[]
    from: string
    to: string
}): Promise<JobDto> {
    return request<JobDto>(
        `${TSX_API_ROOTS.jobs}/enqueue`,
        'POST',
        {jobType: 'tsx.export', payload},
        () => ({...MOCK_EXPORT_JOB, payload: payload as unknown as Record<string, unknown>}),
    )
}

export function getJob(jobId: string): Promise<JobDto> {
    return request<JobDto>(
        `${TSX_API_ROOTS.jobs}/${jobId}`,
        'GET',
        undefined,
        () => MOCK_EXPORT_JOB,
    )
}

// ═══════════════════════════════════════════════════════════════
// Helpers
// ═══════════════════════════════════════════════════════════════

/** Lọc theo khoảng `from..to` — cùng ngữ nghĩa với `InsightService._inRange`. */
export function inRange(periodId: string, from?: string, to?: string): boolean {
    if (from && comparePeriodIds(periodId, from) < 0) return false
    if (to && comparePeriodIds(periodId, to) > 0) return false
    return true
}

/**
 * Khoá sắp xếp thời gian của `periodId`.
 *
 * ⚠ KHÔNG dùng so sánh lexicographic thuần: `2026-Q1` > `2026-06` vì 'Q' > '0',
 *   trong khi về mặt thời gian 2026-Q1 (tháng 1–3) lại **trước** 2026-06.
 *   Grain hỗn hợp (Q / MM / FY / Y) là điểm mấu chốt của nhóm TSX.
 *
 * Quy ước vị trí:
 *   - `YYYY-Qn`  → tháng đầu của quý (01 · 04 · 07 · 10)
 *   - `YYYY-MM`  → tháng đó (tháng phải giữ nguyên, nếu không mọi tháng trong năm trùng nhau)
 *   - `YYYY-FY`  → **cuối năm** (12) — năm tài chính là kỳ bao trùm cả năm
 *   - `YYYY`     → cuối năm (12)
 */
export function periodSortKey(periodId: string): string {
    const match = /^(\d{4})(?:-(Q[1-4]|M\d{2}|FY|\d{2}|\d{4}))?$/.exec(periodId)
    if (!match) return periodId
    const year = match[1]
    const grain = match[2]
    if (!grain) return `${year}-12`
    if (grain === 'FY') return `${year}-12`
    if (grain.startsWith('Q')) {
        const quarter = Number(grain[1])
        return `${year}-${String((quarter - 1) * 3 + 1).padStart(2, '0')}`
    }
    if (grain.startsWith('M')) return `${year}-${grain.slice(1)}`
    if (grain.length === 2) return `${year}-${grain}`
    return `${year}-12`
}

/** So sánh 2 `periodId` theo trục thời gian. */
export function comparePeriodIds(a: string, b: string): number {
    return periodSortKey(a).localeCompare(periodSortKey(b))
}

function buildMockExplain(formulaCode: string, periodId?: string): ExplainCard {
    const code = formulaCode.replace('#', '')
    const period = periodId ?? '2026-Q2'

    if (code === '30') {
        // ROE #30 trả về **phân số** (native/ratios.py:83) — giữ nguyên giá trị backend trả về.
        return {
            formulaCode: '#30',
            title: 'ROE',
            decisionLine: `Lợi nhuận trên vốn chủ — kỳ ${period}`,
            formula: 'ROE = Biên LN ròng × Vòng quay TS × Đòn bẩy',
            inputs: [
                {code: 'DT', label: 'Doanh thu', value: 180000000000},
                {code: 'LNST', label: 'LN sau thuế', value: 40700000000},
                {code: 'TS', label: 'Tổng tài sản', value: 500000000000},
                {code: 'VCSH', label: 'Vốn CSH', value: 220000000000},
                {code: 'ROE', label: 'ROE', value: 0.185},
            ],
            note: 'Lineage: BCTC → pack Dupont → #30.',
            stubApp: true,
        }
    }

    if (code === '234') {
        return {
            formulaCode: '#234',
            title: 'ROIC',
            decisionLine: `Tỷ suất sinh lời trên vốn đầu tư — ${period}`,
            formula: 'ROIC = NOPAT / Invested Capital; NOPAT = EBIT×(1−Tc)',
            inputs: [
                {code: 'NOPAT', label: 'NOPAT', value: 19600000000},
                {code: 'IC', label: 'Vốn đầu tư', value: 137370000000},
                {code: 'ROIC', label: 'ROIC %', value: 14.27},
            ],
            note: 'Quyết định: ROIC có vượt WACC không? Xem #233.',
            stubApp: true,
        }
    }

    if (code === '233') {
        return {
            formulaCode: '#233',
            title: 'Spread ROIC−WACC',
            decisionLine: `Chênh lệch ROIC so với WACC — ${period}`,
            formula: 'Spread = ROIC − WACC',
            inputs: [
                {code: 'ROIC', label: 'ROIC %', value: 14.27},
                {code: 'WACC', label: 'WACC %', value: 11.15},
                {code: 'Spread', label: 'Spread %', value: 3.12},
            ],
            note: 'Đang tạo giá trị kinh tế (spread ≥ 0).',
            stubApp: true,
        }
    }

    if (code === '141') {
        return {
            formulaCode: '#141',
            title: 'EVA',
            decisionLine: `Lợi nhuận kinh tế — ${period}`,
            formula: 'EVA = NOPAT − WACC × Invested Capital',
            inputs: [
                {code: 'NOPAT', label: 'NOPAT', value: 19600000000},
                {code: 'WACC×IC', label: 'Chi phí vốn', value: 15316755000},
                {code: 'EVA', label: 'EVA', value: 4283245000},
            ],
            note: 'Số tiền tuyệt đối sau khi trừ chi phí vốn stub.',
            stubApp: true,
        }
    }

    if (code === '11' || code === '12') {
        const isCurrent = code === '11'
        return {
            formulaCode: isCurrent ? '#11' : '#12',
            title: isCurrent ? 'Current ratio' : 'Quick ratio',
            decisionLine: isCurrent
                ? `Thanh khoản ngắn hạn — ${period}`
                : `Thanh khoản nhanh — ${period}`,
            formula: isCurrent ? 'Current = TS_NHANH / NO_NHANH' : 'Quick stub = (TIEN + AR) / NO_NHANH',
            inputs: isCurrent
                ? [
                    {code: 'TS_NHANH', label: 'TS ngắn hạn', value: 150000000000},
                    {code: 'NO_NHANH', label: 'Nợ ngắn hạn', value: 95000000000},
                    {code: 'Current', label: 'lần', value: 1.58},
                ]
                : [
                    {code: 'TIEN', label: 'Tiền', value: 154230000000},
                    {code: 'AR', label: 'Phải thu', value: 45000000000},
                    {code: 'NO_NHANH', label: 'Nợ NH', value: 95000000000},
                    {code: 'Quick', label: 'lần', value: 2.1},
                ],
            note: isCurrent
                ? 'Ngưỡng HOME: ≥1,5 OK · 1,0–1,5 WARN · <1,0 DANGER'
                : 'Không gắn nhầm với Current #11.',
            stubApp: true,
        }
    }

    return {
        formulaCode: `#${code}`,
        title: 'Chưa có thẻ Explain',
        decisionLine: 'Chỉ số này chưa có thẻ giải thích trong InsightStore',
        formula: '—',
        inputs: [],
        note: 'Xem nguồn ghi trên thẻ KPI; thẻ Explain bổ sung theo Decision Pack.',
        stubApp: true,
    }
}

/** Chỉ dùng trong test — xoá overlay để mỗi test bắt đầu từ trạng thái fixture gốc. */
export function resetTsxApiOverlay(): void {
    overlay.clear()
}
