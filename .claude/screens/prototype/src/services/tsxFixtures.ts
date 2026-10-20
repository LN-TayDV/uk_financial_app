/**
 * tsxFixtures — Bản sao **nguyên văn** contract backend cho nhóm TSX (Phân tích đa kỳ).
 *
 * ⚠ MOCK — không phải dữ liệu production.
 *
 * Nguồn bằng chứng (đã đọc code backend):
 *   - `uk.fn/fn.ctx/func/ws/insight/insight_web_service.py`  → prefix `/api/v1/insight`
 *   - `uk.fn/fn.ctx/func/app/insight/insight_app_service.py` → shape response + `seedDemo()` (line 869)
 *   - `uk.fn/fn.ctx/func/ws/formula/formula_web_service.py`    → prefix `/api/v1/formulas`
 *   - `uk.fn/fn.ctx/func/dom/formula/ratio/financial_ratio_formulas.py` → thang đo của #30
 *   - `uk.core/application/web/api/jobs_router.py`            → prefix `/api/v1/jobs`
 *   - `uk.core/fixtures/api_registry/cf-fx-policy.json`       → prefix `/api/v1/cf`
 *   - `uk.core/fixtures/api_registry/sys-period.json`         → prefix `/api/v1/sys` (dùng chung SYS-105)
 *
 * ⚠ **Không có** router `/api/v1/tsx` — nhóm TSX **không sở hữu** endpoint riêng.
 *
 * ⚠ **Lưu ý thang đo (rất quan trọng khi hiển thị):**
 *   - `dupont.roe` trả về **phân số** (0.0929) — công thức #30 = `profitMargin × assetTurnover × equityMultiplier`
 *     (`native/ratios.py:83` — trả thẳng tích, KHÔNG nhân 100).
 *   - `roic.roicPct` / `roic.spreadPct` trả về **phần trăm** (backend đã nhân 100 tại `insight_app_service.py:586`).
 *   - `dupont.profitMargin` là **phân số**; `assetTurnover` / `equityMultiplier` là **hệ số lần**.
 *   → UI phải scale đúng từng chỉ tiêu, nếu không sẽ hiện sai 100 lần.
 */

// ═══════════════════════════════════════════════════════════════
// 1. POST /api/v1/insight/periods → InsightService.listPeriods()
// ═══════════════════════════════════════════════════════════════

/** `_toStatus()` — trạng thái sẵn sàng dữ liệu của 1 kỳ. */
export interface InsightPeriodStatus {
    periodId: string
    /** "Trống" (chưa có statements) | "Đủ" (có pack DuPont) | "Thiếu" (thiếu pack) */
    readiness: string
    /** Nhãn trạng thái chứng thực: "Đã chốt" | "Nháp" | "Mở lại". */
    certStatus: string
    dupontReady: boolean
    certifiedBy: string | null
    certifiedAt: string | null
}

/** Bám `seedDemo()` — `insight_app_service.py:869`. */
export const MOCK_INSIGHT_PERIODS: InsightPeriodStatus[] = [
    {periodId: '2024-Q3', readiness: 'Trống', certStatus: 'Nháp', dupontReady: false, certifiedBy: null, certifiedAt: null},
    {
        periodId: '2024-Q4',
        readiness: 'Đủ',
        certStatus: 'Đã chốt',
        dupontReady: true,
        certifiedBy: 'seed',
        certifiedAt: '2026-01-15T10:00:00+07:00',
    },
    {periodId: '2025-Q1', readiness: 'Đủ', certStatus: 'Nháp', dupontReady: true, certifiedBy: null, certifiedAt: null},
    {periodId: '2025-Q2', readiness: 'Đủ', certStatus: 'Nháp', dupontReady: true, certifiedBy: null, certifiedAt: null},
    {periodId: '2025-Q3', readiness: 'Đủ', certStatus: 'Nháp', dupontReady: true, certifiedBy: null, certifiedAt: null},
    {periodId: '2025-Q4', readiness: 'Đủ', certStatus: 'Nháp', dupontReady: true, certifiedBy: null, certifiedAt: null},
    // 2026-Q1 seed KHÔNG có LNST → không đủ pack DuPont
    {periodId: '2026-Q1', readiness: 'Thiếu', certStatus: 'Nháp', dupontReady: false, certifiedBy: null, certifiedAt: null},
    {periodId: '2026-Q2', readiness: 'Đủ', certStatus: 'Nháp', dupontReady: true, certifiedBy: null, certifiedAt: null},
]

// ═══════════════════════════════════════════════════════════════
// 2. POST /api/v1/insight/dupont → InsightService.dupontRange()
// ═══════════════════════════════════════════════════════════════

/**
 * `_toDupont()` — pack DuPont 3 yếu tố + ROE.
 * `roe` là **phân số**; `profitMargin` là **phân số**; `assetTurnover` / `equityMultiplier` là **hệ số**.
 */
export interface DupontPoint {
    periodId: string
    /** true = kỳ thiếu pack Dupont → toàn bộ số đo = null. */
    missing: boolean
    profitMargin: number | null
    assetTurnover: number | null
    equityMultiplier: number | null
    /** ROE dạng **phân số** (0.0929 = 9.29%). */
    roe: number | null
    certStatus: string
}

export const MOCK_INSIGHT_DUPONT: DupontPoint[] = [
    {periodId: '2024-Q3', missing: true, profitMargin: null, assetTurnover: null, equityMultiplier: null, roe: null, certStatus: 'Nháp'},
    {periodId: '2024-Q4', missing: false, profitMargin: 0.1, assetTurnover: 0.318182, equityMultiplier: 2.378378, roe: 0.075666, certStatus: 'Đã chốt'},
    {periodId: '2025-Q1', missing: false, profitMargin: 0.106667, assetTurnover: 0.333333, equityMultiplier: 2.368421, roe: 0.084211, certStatus: 'Nháp'},
    {periodId: '2025-Q2', missing: false, profitMargin: 0.108861, assetTurnover: 0.343478, equityMultiplier: 2.358974, roe: 0.088192, certStatus: 'Nháp'},
    {periodId: '2025-Q3', missing: false, profitMargin: 0.109091, assetTurnover: 0.351064, equityMultiplier: 2.35, roe: 0.090006, certStatus: 'Nháp'},
    {periodId: '2025-Q4', missing: false, profitMargin: 0.111429, assetTurnover: 0.360825, equityMultiplier: 2.309524, roe: 0.092862, certStatus: 'Nháp'},
    // 2026-Q1 thiếu LNST trong seed → thiếu pack DuPont
    {periodId: '2026-Q1', missing: true, profitMargin: null, assetTurnover: null, equityMultiplier: null, roe: null, certStatus: 'Nháp'},
    {periodId: '2026-Q2', missing: false, profitMargin: 0.226111, assetTurnover: 0.36, equityMultiplier: 2.272727, roe: 0.185, certStatus: 'Nháp'},
]

// ═══════════════════════════════════════════════════════════════
// 3. POST /api/v1/insight/roic → InsightService.roicRange()
// ═══════════════════════════════════════════════════════════════

/**
 * `_toRoic()` — NOPAT = EBIT×(1−20%); IC = VCSH + NO − TIEN (2026-Q2 có IC tường minh 137.37 tỷ).
 * `roicPct` / `spreadPct` là **phần trăm**; `eva` là **VND tuyệt đối**.
 */
export interface RoicPoint {
    periodId: string
    missing: boolean
    nopat: number | null
    investedCapital: number | null
    roicPct: number | null
    spreadPct: number | null
    eva: number | null
    waccPct: number | null
    certStatus: string
}

export const MOCK_INSIGHT_ROIC: RoicPoint[] = [
    {periodId: '2024-Q3', missing: true, nopat: null, investedCapital: null, roicPct: null, spreadPct: null, eva: null, waccPct: 11.15, certStatus: 'Nháp'},
    {periodId: '2024-Q4', missing: false, nopat: 17600000000, investedCapital: 404800000000, roicPct: 4.35, spreadPct: -6.8, eva: -27535200000, waccPct: 11.15, certStatus: 'Đã chốt'},
    {periodId: '2025-Q1', missing: false, nopat: 19200000000, investedCapital: 414000000000, roicPct: 4.64, spreadPct: -6.51, eva: -26961000000, waccPct: 11.15, certStatus: 'Nháp'},
    {periodId: '2025-Q2', missing: false, nopat: 20000000000, investedCapital: 423200000000, roicPct: 4.73, spreadPct: -6.42, eva: -27186800000, waccPct: 11.15, certStatus: 'Nháp'},
    {periodId: '2025-Q3', missing: false, nopat: 20800000000, investedCapital: 432400000000, roicPct: 4.81, spreadPct: -6.34, eva: -27412600000, waccPct: 11.15, certStatus: 'Nháp'},
    {periodId: '2025-Q4', missing: false, nopat: 21600000000, investedCapital: 446200000000, roicPct: 4.84, spreadPct: -6.31, eva: -28151300000, waccPct: 11.15, certStatus: 'Nháp'},
    {periodId: '2026-Q1', missing: false, nopat: 20800000000, investedCapital: 450800000000, roicPct: 4.61, spreadPct: -6.54, eva: -29464200000, waccPct: 11.15, certStatus: 'Nháp'},
    {periodId: '2026-Q2', missing: false, nopat: 19600000000, investedCapital: 137370000000, roicPct: 14.27, spreadPct: 3.12, eva: 4283245000, waccPct: 11.15, certStatus: 'Nháp'},
]

// ═══════════════════════════════════════════════════════════════
// 4. POST /api/v1/insight/zscore → InsightService.zscoreRange()
// ═══════════════════════════════════════════════════════════════

/**
 * `_toZscore()` — Altman Z″ 4 biến: `z = 6.56·x1 + 3.26·x2 + 6.72·x3 + 1.05·x4`
 * (x5 = DT/TS **không** tham gia công thức — backend ghi rõ ở `insight_app_service.py:518`).
 * Ngưỡng: z ≥ 2.9 "An toàn" · z ≥ 1.1 "Cảnh báo" · còn lại "Nguy hiểm".
 */
export interface ZScorePoint {
    periodId: string
    missing: boolean
    x1: number | null
    x2: number | null
    x3: number | null
    x4: number | null
    x5: number | null
    z: number | null
    vung: string | null
    certStatus: string
}

export const MOCK_INSIGHT_ZSCORE: ZScorePoint[] = [
    {periodId: '2024-Q3', missing: true, x1: null, x2: null, x3: null, x4: null, x5: null, z: null, vung: null, certStatus: 'Nháp'},
    {periodId: '2024-Q4', missing: false, x1: 0.159091, x2: 0.125, x3: 0.05, x4: 0.72549, x5: 0.318182, z: 2.55, vung: 'Cảnh báo', certStatus: 'Đã chốt'},
    {periodId: '2025-Q1', missing: false, x1: 0.151111, x2: 0.128889, x3: 0.053333, x4: 0.730769, x5: 0.333333, z: 2.54, vung: 'Cảnh báo', certStatus: 'Nháp'},
    {periodId: '2025-Q2', missing: false, x1: 0.141304, x2: 0.130435, x3: 0.054348, x4: 0.735849, x5: 0.343478, z: 2.49, vung: 'Cảnh báo', certStatus: 'Nháp'},
    {periodId: '2025-Q3', missing: false, x1: 0.131915, x2: 0.131915, x3: 0.055319, x4: 0.740741, x5: 0.351064, z: 2.45, vung: 'Cảnh báo', certStatus: 'Nháp'},
    {periodId: '2025-Q4', missing: false, x1: 0.123711, x2: 0.134021, x3: 0.05567, x4: 0.763636, x5: 0.360825, z: 2.42, vung: 'Cảnh báo', certStatus: 'Nháp'},
    {periodId: '2026-Q1', missing: false, x1: 0.118367, x2: 0.138776, x3: 0.053061, x4: 0.781818, x5: 0.346939, z: 2.41, vung: 'Cảnh báo', certStatus: 'Nháp'},
    {periodId: '2026-Q2', missing: false, x1: 0.11, x2: 0.14, x3: 0.049, x4: 0.785714, x5: 0.36, z: 2.33, vung: 'Cảnh báo', certStatus: 'Nháp'},
]

// ═══════════════════════════════════════════════════════════════
// 5. POST /api/v1/insight/explain → InsightService.explain()
// ═══════════════════════════════════════════════════════════════

export interface ExplainInput {
    code: string
    label: string
    value: number | string | null
}

export interface ExplainCard {
    formulaCode: string
    title: string
    decisionLine: string
    formula: string
    inputs: ExplainInput[]
    note: string
    /** Backend luôn gắn cờ stub — dùng để cảnh báo người dùng. */
    stubApp: boolean
}

/** Các mã công thức backend thực sự có thẻ Explain (`insight_app_service.py:442-453`). */
export const MOCK_EXPLAIN_SUPPORTED_CODES = ['30', '234', '233', '141', '11', '12'] as const

// ═══════════════════════════════════════════════════════════════
// 6. POST /api/v1/formulas/catalog → metric registry
// ═══════════════════════════════════════════════════════════════

export interface MetricDef {
    id: number
    code: string
    name: string
    group: string
    phase: string
    /** "active" | "frozen" | "draft" — chỉ `active` mới được chọn trong workspace. */
    status: string
    version: string
    feeds?: string[]
}

export interface MetricCatalog {
    totalSlots: number
    activeCount: number
    metrics: MetricDef[]
    links?: {feedsDecision: string[]; setting: string[]}
}

export const MOCK_METRIC_CATALOG: MetricCatalog = {
    totalSlots: 510,
    activeCount: 18,
    metrics: [
        {id: 30, code: '#30', name: 'ROE (DuPont)', group: 'BCTC & Ross', phase: 'P1', status: 'active', version: 'v1.0', feeds: ['MAIN-CFO-01']},
        {id: 234, code: '#234', name: 'ROIC', group: 'Vốn', phase: 'P1', status: 'active', version: 'v1.0'},
        {id: 233, code: '#233', name: 'Spread ROIC−WACC', group: 'Vốn', phase: 'P1', status: 'active', version: 'v1.0'},
        {id: 141, code: '#141', name: 'EVA', group: 'Vốn', phase: 'P1', status: 'active', version: 'v1.0'},
        {id: 1, code: '#1', name: 'NWC — Vốn lưu động ròng', group: 'Vốn lưu động', phase: 'P1', status: 'active', version: 'v1.0'},
        {id: 88, code: '#88', name: 'WACC', group: 'Vốn', phase: 'P2', status: 'frozen', version: 'v2.0'},
        {id: 530, code: '#530', name: 'ROE nội bộ (điều chỉnh)', group: 'BCTC & Ross', phase: 'P2', status: 'draft', version: 'v0.1'},
    ],
    links: {feedsDecision: ['MAIN-CFO-01', 'UI-EXPLAIN', 'HOME-00'], setting: ['MAIN-FORM-01']},
}

// ═══════════════════════════════════════════════════════════════
// 7. GET/PUT /api/v1/sys/period — period spine (dùng chung SYS-105)
// ═══════════════════════════════════════════════════════════════

/**
 * ⚠ DOMAIN_GAP-TSX-02 — `sys-period.json` là **system of record dùng chung** giữa
 * SYS-105 (chọn kỳ hiện tại) và TSX-102 (định nghĩa spine/horizon).
 * Hai màn ghi **tập field rời nhau** trên cùng 1 resource → phải ghi tay tránh đè nhau.
 *
 * ⚠ DOMAIN_GAP-TSX-09 — `availablePeriods` của spine chỉ có 4 kỳ
 *   (`2026-Q1`, `2026-Q2`, `2026-Q3`, `2026-06`) trong khi `insight/periods` có 8 kỳ.
 *   → Màn TSX dùng **hợp nhất** 2 nguồn để lọc, và cảnh báo ở TSX-102a.
 */
export interface PeriodSpine {
    periodId: string
    periodLabel: string
    asOf: string
    /** "M" | "Q" | "Y" — đơn vị thời gian gốc của spine. */
    grain: string
    /** "qoq" | "yoy" | "none" — kỳ so sánh mặc định. */
    compareSpan: string
    /** Trạng thái dữ liệu (readiness) do backend quyết định. */
    dataStatus: string
    availablePeriods: string[]
}

export const MOCK_PERIOD_SPINE: PeriodSpine = {
    periodId: '2026-Q2',
    periodLabel: 'Quý II/2026',
    asOf: '2026-06-30',
    grain: 'Q',
    compareSpan: 'qoq',
    dataStatus: 'has_bctc',
    availablePeriods: ['2026-Q1', '2026-Q2', '2026-Q3', '2026-06'],
}

// ═══════════════════════════════════════════════════════════════
// 8. GET /api/v1/cf/fx-policy — tỷ giá trung tâm (TSX-001b)
// ═══════════════════════════════════════════════════════════════

export interface FxMidRate {
    value: number
    pair: string
    sourceClass: string
    source: string
    how: string
    asOf: string
    quality: string
}

export interface FxPolicy {
    fxMidRate: FxMidRate
    policyBaseline: {
        sourceClass: string
        source: string
        tradeBandPct: number
        unhedgedLimitUsd: number
        minHedgeRatioPct: number
    }
    effective: {
        tradeBandPct: number
        unhedgedLimitUsd: number
        minHedgeRatioPct: number
        override: unknown
    }
    live: {openExposureUsd: number; sourceClass: string; source: string; asOf: string}
}

export const MOCK_FX_POLICY: FxPolicy = {
    fxMidRate: {
        value: 25420,
        pair: 'USD/VND',
        sourceClass: 'A',
        source: 'NHNN công bố tỷ giá trung tâm hàng ngày',
        how: 'public rate board · asOf business day',
        asOf: '2026-07-15',
        quality: 'official-ref',
    },
    policyBaseline: {
        sourceClass: 'D',
        source: 'Treasury desk FX policy',
        tradeBandPct: 5,
        unhedgedLimitUsd: 500000,
        minHedgeRatioPct: 60,
    },
    effective: {
        tradeBandPct: 5,
        unhedgedLimitUsd: 500000,
        minHedgeRatioPct: 60,
        override: null,
    },
    live: {
        openExposureUsd: 720000,
        sourceClass: 'B',
        source: 'Open FX position · treasury blotter',
        asOf: '2026-07-15',
    },
}

// ═══════════════════════════════════════════════════════════════
// 9. POST /api/v1/jobs/enqueue + GET /api/v1/jobs/{id} — job bất đồng bộ
// ═══════════════════════════════════════════════════════════════

export interface JobDto {
    id: string
    jobType: string
    status: string
    payload: Record<string, unknown>
    result: Record<string, unknown>
    error: string | null
    createdAt: string | null
    updatedAt: string | null
    taskId: string
    state: string
    /** 0–100 — backend trả về theo trạng thái job. */
    progress: number
}

export const MOCK_EXPORT_JOB: JobDto = {
    id: 'job-tsx-export-0001',
    jobType: 'tsx.export',
    status: 'DONE',
    payload: {},
    result: {ok: true},
    error: null,
    createdAt: '2026-07-15T10:00:00+07:00',
    updatedAt: '2026-07-15T10:00:05+07:00',
    taskId: 'job-tsx-export-0001',
    state: 'DONE',
    progress: 100,
}
