/**
 * tsxFixtures — Bản sao **nguyên văn** contract backend cho nhóm TSX (Phân tích đa kỳ).
 *
 * ⚠ MOCK — không phải dữ liệu production.
 *
 * Nguồn bằng chứng (đã đọc code backend):
 *   - `uk.fn/fn.ctx/func/ws/insight/insight_web_service.py`  → prefix `/api/v1/insight`
 *   - `uk.fn/fn.ctx/func/app/insight/insight_app_service.py` → shape response + `seedDemo()`
 *   - `uk.fn/fn.ctx/func/dom/insight/calculators.py`          → phép tính + `provenance`
 *   - `uk.fn/fn.ctx/func/dom/insight/model_provenance.py`     → modelId / nguồn / giới hạn
 *   - `uk.fn/fn.ctx/func/dom/insight/metric_result.py`        → `status` + `reason` của chỉ tiêu
 *   - `uk.fn/fn.ctx/func/dom/insight/statement_map.py`        → nguồn ngoài → internal code
 *   - `uk.fn/fn.ctx/func/ws/formula/formula_web_service.py`    → prefix `/api/v1/formulas`
 *   - `uk.core/application/web/api/jobs_router.py`            → prefix `/api/v1/jobs`
 *   - `uk.core/fixtures/api_registry/cf-fx-policy.json`       → prefix `/api/v1/cf`
 *   - `uk.core/fixtures/api_registry/sys-period.json`         → prefix `/api/v1/sys` (dùng chung SYS-105)
 *
 * ⚠ **Không có** router `/api/v1/tsx` — nhóm TSX **không sở hữu** endpoint riêng.
 *
 * ⚠ **Lưu ý thang đo (rất quan trọng khi hiển thị):**
 *   - `dupont.roe` / `dupont.profitMargin` trả về **phân số** (0.0929) → `metrics[...].scale = 100`.
 *   - `roic.roicPct` / `roic.spreadPct` / `roic.waccPct` trả về **phần trăm** (8.0) → `scale = 1`.
 *   - `dupont.assetTurnover` / `equityMultiplier` là **hệ số lần** → `scale = 1`.
 *   → Quy tắc dùng chung: `metrics[x].value` **bằng đúng** giá trị của khoá phẳng;
 *     `metrics[x].scale` là hệ số nhân **khi hiển thị**. UI không được tự đoán.
 *
 * ⚠ **Thiếu dữ liệu ≠ 0**: mọi chỉ tiêu không tính được trả `null` kèm
 *   `metrics[...].status` + `metrics[...].reason` (xem `MetricStatus`).
 *
 * ⚠ **Mock này sinh từ backend thật** (service `InsightService` với `seedDemo()`, dump
 *   `backend-dump.json`) — số liệu **nguyên văn** từ backend, không tự chế ra.
 */

// ═══════════════════════════════════════════════════════════════════════
// 0. Kiểu dùng chung — trạng thái dữ liệu & provenance
// ═══════════════════════════════════════════════════════════════════════

/**
 * `dataStatus` — phân biệt dữ liệu **thật** với dữ liệu demo.
 * - `real`    — từ nguồn ngoài đã xác minh (SEC EDGAR …)
 * - `fixture` — dữ liệu demo/mô phỏng nội bộ
 * - `partial` — có số nhưng thiếu pack bắt buộc
 * - `empty`   — chưa có số liệu
 */
export type TsxDataStatus = 'real' | 'fixture' | 'partial' | 'empty'

/** Provenance của một kỳ — nguồn, ngày công bố, chuẩn kế toán, đơn vị, tag nguồn. */
export interface TsxSourceRef {
    sourceId?: string
    sourceLabel?: string
    taxonomy?: string
    accountingStandard?: string
    currency?: string
    periodGrain?: string
    periodEnd?: string
    fiscalYearLabel?: string
    /** Ngày công bố bản gốc (10-K đầu tiên của kỳ). */
    filedAt?: string | null
    latestFiledAt?: string | null
    accessionNumbers?: string[]
    entityName?: string
    cik?: string
    /** Ánh xạ internal code → tag XBRL của nguồn. */
    tagMap?: Record<string, string>
    valueBasis?: string
}

/** Provenance của **mô hình** — công thức nào, hệ số nào, giới hạn diễn giải ra sao. */
export interface TsxModelProvenance {
    modelId?: string
    label?: string
    formula?: string
    source?: string
    scope?: string
    limitations?: string
    [key: string]: unknown
}

/** Trạng thái của một chỉ tiêu — kèm lý do ổn định để UI dịch. */
export interface TsxMetricDetail {
    value: number | null
    /** 'OK' | 'NOT_APPLICABLE' | 'MISSING_INPUT' | 'ZERO_DENOMINATOR' */
    status: string
    reason: string | null
    unit: string
    /** Hệ số nhân khi hiển thị (100 cho phần trăm). */
    scale: number
    /** Ghi chú phương pháp (biến thể quick ratio, nguồn thuế …). */
    method: string | null
}

/** Nguồn dữ liệu ngoài mà backend hỗ trợ (`GET /api/v1/insight/sources`). */
export interface TsxSourceDescriptor {
    sourceId: string
    label: string
    taxonomy: string
    accountingStandard: string
    currency: string
    periodGrain: string
    endpointTemplate: string
    sourceReference: string
    licenseNote: string
    limitations: string
    requiredParams: {name: string; type: string; required: boolean; note: string}[]
    mappedCodes: string[]
}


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
    /** Nguồn dữ liệu của kỳ — `real` | `fixture` | `partial` | `empty`. */
    dataStatus?: TsxDataStatus
    /** Provenance của kỳ (nguồn, ngày công bố, chuẩn kế toán, đơn vị …). */
    source?: TsxSourceRef | null
}

/** Nguồn "demo" — dữ liệu **không** phải dữ liệu thật (khớp `FIXTURE_SOURCE_ID` backend). */
const FIXTURE_SOURCE: TsxSourceRef = {
    sourceId: 'INSIGHT_SEED_DEMO',
    sourceLabel: 'InsightStore demo seed (dữ liệu mô phỏng — KHÔNG phải dữ liệu thật)',
    accountingStandard: 'TT99 (giả lập)',
    currency: 'VND',
    periodGrain: 'Q',
    valueBasis: 'seed',
}

/** Một chỉ tiêu trong `metrics` — `value` luôn bằng giá trị của khoá phẳng tương ứng. */
interface MetricFieldSpec {
    name: string
    /** Đơn vị của **giá trị gốc**: ratio | percent | money | score. */
    unit: string
    /** Hệ số nhân khi hiển thị (100 cho phân số hiển thị thành phần trăm). */
    scale: number
    /** Lý do khi không có giá trị (mặc định `PACK_INCOMPLETE`). */
    reason?: string
}

/**
 * Bổ sung `metrics` / `provenance` / `dataStatus` / `source` cho mock — để mock **bám sát**
 * contract backend (`_toDupont` · `_toRoic` · `_toZscore`).
 *
 * `dataStatus` lấy theo **kỳ** (từ `MOCK_INSIGHT_PERIODS`) — không suy từ `missing`,
 * vì `dataStatus` là thuộc tính của kỳ, không của pack chỉ tiêu.
 */
function decorateMetricRows<T extends {periodId: string; missing: boolean}>(
    rows: T[],
    fields: MetricFieldSpec[],
    provenance: TsxModelProvenance,
): (T & {
    metrics: Record<string, TsxMetricDetail>
    dataStatus: TsxDataStatus
    source: TsxSourceRef
    provenance: TsxModelProvenance
})[] {
    return rows.map(row => {
        const metrics: Record<string, TsxMetricDetail> = {}
        for (const f of fields) {
            const raw = (row as unknown as Record<string, unknown>)[f.name]
            const value = typeof raw === 'number' ? raw : null
            metrics[f.name] = {
                value,
                status: value === null ? 'MISSING_INPUT' : 'OK',
                reason: value === null ? (f.reason ?? 'PACK_INCOMPLETE') : null,
                unit: f.unit,
                scale: f.scale,
                method: null,
            }
        }
        const period = MOCK_INSIGHT_PERIODS.find(p => p.periodId === row.periodId)
        return {
            ...row,
            metrics,
            dataStatus: period?.dataStatus ?? 'fixture',
            source: FIXTURE_SOURCE,
            provenance,
        }
    })
}

/** Bám `seedDemo()` — `insight_app_service.py`. */
export const MOCK_INSIGHT_PERIODS: InsightPeriodStatus[] = [
    {periodId: '2024-Q3', readiness: 'Trống', certStatus: 'Nháp', dupontReady: false, certifiedBy: null, certifiedAt: null, dataStatus: 'empty', source: FIXTURE_SOURCE},
    {
        periodId: '2024-Q4',
        readiness: 'Đủ',
        certStatus: 'Đã chốt',
        dupontReady: true,
        certifiedBy: 'seed',
        certifiedAt: '2026-01-15T10:00:00+07:00',
        dataStatus: 'fixture',
        source: FIXTURE_SOURCE,
    },
    {periodId: '2025-Q1', readiness: 'Đủ', certStatus: 'Nháp', dupontReady: true, certifiedBy: null, certifiedAt: null, dataStatus: 'fixture', source: FIXTURE_SOURCE},
    {periodId: '2025-Q2', readiness: 'Đủ', certStatus: 'Nháp', dupontReady: true, certifiedBy: null, certifiedAt: null, dataStatus: 'fixture', source: FIXTURE_SOURCE},
    {periodId: '2025-Q3', readiness: 'Đủ', certStatus: 'Nháp', dupontReady: true, certifiedBy: null, certifiedAt: null, dataStatus: 'fixture', source: FIXTURE_SOURCE},
    {periodId: '2025-Q4', readiness: 'Đủ', certStatus: 'Nháp', dupontReady: true, certifiedBy: null, certifiedAt: null, dataStatus: 'fixture', source: FIXTURE_SOURCE},
    // 2026-Q1 seed KHÔNG có LNST → không đủ pack DuPont
    {periodId: '2026-Q1', readiness: 'Thiếu', certStatus: 'Nháp', dupontReady: false, certifiedBy: null, certifiedAt: null, dataStatus: 'partial', source: FIXTURE_SOURCE},
    {periodId: '2026-Q2', readiness: 'Đủ', certStatus: 'Nháp', dupontReady: true, certifiedBy: null, certifiedAt: null, dataStatus: 'fixture', source: FIXTURE_SOURCE},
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
    dataStatus?: TsxDataStatus
    source?: TsxSourceRef | null
    provenance?: TsxModelProvenance
    /** Trạng thái + lý do của từng chỉ tiêu (thiếu dữ liệu ≠ 0). */
    metrics?: Record<string, TsxMetricDetail>
}

/** Provenance mô hình DuPont — khớp `func.dom.insight.model_provenance`. */
export const MOCK_DUPONT_PROVENANCE: TsxModelProvenance = {
    modelId: 'DUPONT_3STEP',
    label: 'DuPont 3 bước',
    formula: 'ROE = Biên LN ròng × Vòng quay tài sản × Đòn bẩy tài chính',
    source:
        "Subramanyam K.R., 'Financial Statement Analysis', 11th ed. (cấu trúc 3 bước); " +
        "Robinson C., Henry A., Pirie R., 'Analysis of Financial Statements', 3rd ed.",
    scope:
        'Bản phân rã 3 bước phổ biến nhất. Finora dùng số dư cuối kỳ cho vòng quay và đòn bẩy.',
    limitations:
        'Không phân rã được phần đóng góp của lãi vay và thuế; ROE có nghĩa với vốn chủ dương.',
    balanceConvention: 'ending',
    steps: 3,
}

export const MOCK_INSIGHT_DUPONT: DupontPoint[] = decorateMetricRows(
    [
        {periodId: '2024-Q3', missing: true, profitMargin: null, assetTurnover: null, equityMultiplier: null, roe: null, certStatus: 'Nháp'},
        {periodId: '2024-Q4', missing: false, profitMargin: 0.1, assetTurnover: 0.3181818181818182, equityMultiplier: 2.3783783783783785, roe: 0.0756756756756757, certStatus: 'Đã chốt'},
        {periodId: '2025-Q1', missing: false, profitMargin: 0.10666666666666667, assetTurnover: 0.3333333333333333, equityMultiplier: 2.3684210526315788, roe: 0.08421052631578947, certStatus: 'Nháp'},
        {periodId: '2025-Q2', missing: false, profitMargin: 0.10886075949367088, assetTurnover: 0.34347826086956523, equityMultiplier: 2.358974358974359, roe: 0.08820512820512821, certStatus: 'Nháp'},
        {periodId: '2025-Q3', missing: false, profitMargin: 0.10909090909090909, assetTurnover: 0.35106382978723405, equityMultiplier: 2.35, roe: 0.09, certStatus: 'Nháp'},
        {periodId: '2025-Q4', missing: false, profitMargin: 0.11142857142857143, assetTurnover: 0.36082474226804123, equityMultiplier: 2.3095238095238093, roe: 0.09285714285714286, certStatus: 'Nháp'},
        // 2026-Q1 thiếu LNST trong seed → thiếu pack DuPont
        {periodId: '2026-Q1', missing: true, profitMargin: null, assetTurnover: null, equityMultiplier: null, roe: null, certStatus: 'Nháp'},
        {periodId: '2026-Q2', missing: false, profitMargin: 0.22611111111111112, assetTurnover: 0.36, equityMultiplier: 2.272727272727273, roe: 0.18500000000000003, certStatus: 'Nháp'},
    ],
    [
        {name: 'profitMargin', unit: 'ratio', scale: 100},
        {name: 'assetTurnover', unit: 'ratio', scale: 1},
        {name: 'equityMultiplier', unit: 'ratio', scale: 1},
        {name: 'roe', unit: 'ratio', scale: 100},
    ],
    MOCK_DUPONT_PROVENANCE,
)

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
    dataStatus?: TsxDataStatus
    source?: TsxSourceRef | null
    provenance?: TsxModelProvenance
    metrics?: Record<string, TsxMetricDetail>
}

/** Provenance mô hình ROIC — khớp `func.dom.insight.model_provenance`. */
export const MOCK_ROIC_PROVENANCE: TsxModelProvenance = {
    modelId: 'ROIC_DAMODARAN_2007',
    label: 'ROIC (Damodaran 2007) — NOPAT / vốn đầu tư sổ sách',
    formula: 'ROIC = EBIT × (1 − t) / IC ; EVA = NOPAT − WACC × IC ; Spread = ROIC − WACC',
    source:
        "A. Damodaran, 'Return on Capital (ROC), Return on Invested Capital (ROIC) and Return on " +
        "Equity (ROE): Measurement and Implications', NYU Stern School of Business, 2007-07.",
    scope: 'Đo lợi suất sau thuế trên vốn đầu tư; dùng số liệu kế toán báo cáo, số dư sổ sách.',
    limitations:
        'Không tự điều chỉnh goodwill, R&D vốn hóa hay thuê tài chính; WACC là tham số cấu hình.',
    balanceConvention: 'ending',
    investedCapitalMethod: 'damodaran-book-debt',
    taxRateSource: 'configured-default',
}

export const MOCK_INSIGHT_ROIC: RoicPoint[] = decorateMetricRows(
    [
        {periodId: '2024-Q3', missing: true, nopat: null, investedCapital: null, roicPct: null, spreadPct: null, eva: null, waccPct: 11.15, certStatus: 'Nháp'},
        {periodId: '2024-Q4', missing: false, nopat: 17600000000, investedCapital: 404800000000, roicPct: 4.3478260869565215, spreadPct: -6.802173913043479, eva: -27535200000, waccPct: 11.15, certStatus: 'Đã chốt'},
        {periodId: '2025-Q1', missing: false, nopat: 19200000000, investedCapital: 414000000000, roicPct: 4.63768115942029, spreadPct: -6.51231884057971, eva: -26961000000, waccPct: 11.15, certStatus: 'Nháp'},
        {periodId: '2025-Q2', missing: false, nopat: 20000000000, investedCapital: 423200000000, roicPct: 4.725897920604915, spreadPct: -6.424102079395086, eva: -27186800000, waccPct: 11.15, certStatus: 'Nháp'},
        {periodId: '2025-Q3', missing: false, nopat: 20800000000, investedCapital: 432400000000, roicPct: 4.810360777058279, spreadPct: -6.33963922294172, eva: -27412600000, waccPct: 11.15, certStatus: 'Nháp'},
        {periodId: '2025-Q4', missing: false, nopat: 21600000000, investedCapital: 446200000000, roicPct: 4.840878529807261, spreadPct: -6.309121470192738, eva: -28151300000, waccPct: 11.15, certStatus: 'Nháp'},
        {periodId: '2026-Q1', missing: false, nopat: 20800000000, investedCapital: 490000000000, roicPct: 4.244897959183674, spreadPct: -6.9051020408163275, eva: -33835000000, waccPct: 11.15, certStatus: 'Nháp'},
        {periodId: '2026-Q2', missing: false, nopat: 19600000000, investedCapital: 137370000000, roicPct: 14.268035233311494, spreadPct: 3.118035233311493, eva: 4283245000, waccPct: 11.15, certStatus: 'Nháp'},
    ],
    [
        {name: 'nopat', unit: 'money', scale: 1, reason: 'MISSING_EBIT'},
        {name: 'investedCapital', unit: 'money', scale: 1, reason: 'MISSING_INPUT'},
        {name: 'roicPct', unit: 'percent', scale: 1, reason: 'MISSING_EBIT'},
        {name: 'spreadPct', unit: 'percent', scale: 1, reason: 'MISSING_EBIT'},
        {name: 'eva', unit: 'money', scale: 1, reason: 'MISSING_EBIT'},
        {name: 'waccPct', unit: 'percent', scale: 1},
    ],
    MOCK_ROIC_PROVENANCE,
)

// ═══════════════════════════════════════════════════════════════
// 4. POST /api/v1/insight/zscore → InsightService.zscoreRange()
// ═══════════════════════════════════════════════════════════════

/**
 * `_toZscore()` — Altman Z″ 4 biến (1995): `Z = 3.25 + 6.56·x1 + 3.26·x2 + 6.72·x3 + 1.05·x4`.
 * `x5 = DT/TS` **không** tham gia công thức Z″ (chỉ dùng cho mô hình 5 biến).
 * Ngưỡng: z > 2.6 "An toàn" · 1.1–2.6 "Cảnh báo" · z < 1.1 "Nguy hiểm".
 *
 * `vung` = nhãn tiếng Việt (contract cũ) · `zone` = mã ổn định để frontend dịch.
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
    /** Mã vùng ổn định: `SAFE` | `GREY` | `DISTRESS` | `UNDEFINED`. */
    zone: string
    certStatus: string
    dataStatus?: TsxDataStatus
    source?: TsxSourceRef | null
    provenance?: TsxModelProvenance
    metrics?: Record<string, TsxMetricDetail>
}

/** Provenance mô hình Altman Z″ — khớp `func.dom.insight.model_provenance`. */
export const MOCK_ZSCORE_PROVENANCE: TsxModelProvenance = {
    modelId: 'ALTMAN_Z_DOUBLE_PRIME_1995',
    label: 'Altman Z″ (1995) — doanh nghiệp phi sản xuất & thị trường mới nổi',
    formula: 'Z = 3.25 + 6.56·X1 + 3.26·X2 + 6.72·X3 + 1.05·X4',
    source:
        "E. Altman & J. Hartzell, 'Emerging Market Corporate Bonds — A Scoring System', Salomon Brothers " +
        'Corporate Bond Research, 1995-05-15; tổng hợp tại E. Altman & E. Hotchkiss (2019) và E. Altman, ' +
        "'The Evolution of the Altman Z-Score Models', STOXX, 2017-03-30 (hộp 'Z″ Score Model … Developed " +
        "and Emerging Market Credits (1995)').",
    scope:
        'Mô hình 4 biến cho doanh nghiệp **phi sản xuất** và **thị trường mới nổi** (1995): bỏ X5 ' +
        '(doanh thu/tổng tài sản) để khử ảnh hưởng ngành. X4 = **sổ sách** vốn chủ / tổng nợ.',
    limitations:
        'Vùng phân đoạn: >2.6 an toàn · 1.1–2.6 vùng xám · <1.1 suy thoái. Vùng xám **không** phải ' +
        'xác suất phá sản. Mô hình ước lượng cho thị trường mới nổi; áp dụng cho doanh nghiệp ở thị ' +
        'trường phát triển là **ngoài phạm vi ước lượng gốc** — phải công bố rõ.',
    coefficients: {X1: 6.56, X2: 3.26, X3: 6.72, X4: 1.05, CONST: 3.25},
    safeAbove: 2.6,
    distressBelow: 1.1,
    equityMeasure: 'book',
    zoneSemantics: 'discriminant_zone_not_probability',
}

export const MOCK_INSIGHT_ZSCORE: ZScorePoint[] = decorateMetricRows(
    [
        {periodId: '2024-Q3', missing: true, x1: null, x2: null, x3: null, x4: null, x5: null, z: null, vung: null, zone: 'UNDEFINED', certStatus: 'Nháp'},
        {periodId: '2024-Q4', missing: false, x1: 0.1590909090909091, x2: 0.125, x3: 0.05, x4: 0.7254901960784313, x5: 0.3181818181818182, z: 5.798901069518717, vung: 'An toàn', zone: 'SAFE', certStatus: 'Đã chốt'},
        {periodId: '2025-Q1', missing: false, x1: 0.1511111111111111, x2: 0.1288888888888889, x3: 0.05333333333333334, x4: 0.7307692307692307, x5: 0.3333333333333333, z: 5.787174358974359, vung: 'An toàn', zone: 'SAFE', certStatus: 'Nháp'},
        {periodId: '2025-Q2', missing: false, x1: 0.14130434782608695, x2: 0.13043478260869565, x3: 0.05434782608695652, x4: 0.7358490566037735, x5: 0.34347826086956523, z: 5.740032813781788, vung: 'An toàn', zone: 'SAFE', certStatus: 'Nháp'},
        {periodId: '2025-Q3', missing: false, x1: 0.13191489361702127, x2: 0.13191489361702127, x3: 0.05531914893617021, x4: 0.7407407407407407, x5: 0.35106382978723405, z: 5.69492671394799, vung: 'An toàn', zone: 'SAFE', certStatus: 'Nháp'},
        {periodId: '2025-Q4', missing: false, x1: 0.12371134020618557, x2: 0.13402061855670103, x3: 0.05567010309278351, x4: 0.7636363636363637, x5: 0.36082474226804123, z: 5.67437488284911, vung: 'An toàn', zone: 'SAFE', certStatus: 'Nháp'},
        {periodId: '2026-Q1', missing: false, x1: 0.11836734693877551, x2: 0.13877551020408163, x3: 0.053061224489795916, x4: 0.7818181818181819, x5: 0.3469387755102041, z: 5.656378478664193, vung: 'An toàn', zone: 'SAFE', certStatus: 'Nháp'},
        {periodId: '2026-Q2', missing: false, x1: 0.11, x2: 0.16, x3: 0.049, x4: 0.7857142857142857, x5: 0.36, z: 5.64748, vung: 'An toàn', zone: 'SAFE', certStatus: 'Nháp'},
    ],
    [
        {name: 'x1', unit: 'ratio', scale: 1},
        {name: 'x2', unit: 'ratio', scale: 1},
        {name: 'x3', unit: 'ratio', scale: 1},
        {name: 'x4', unit: 'ratio', scale: 1},
        {name: 'x5', unit: 'ratio', scale: 1},
        {name: 'z', unit: 'score', scale: 1},
    ],
    MOCK_ZSCORE_PROVENANCE,
)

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
// 5b. GET /api/v1/insight/sources · POST /api/v1/insight/bctc/import (khối `source`)
// ═══════════════════════════════════════════════════════════════

/**
 * `GET /api/v1/insight/sources` — danh mục nguồn dữ liệu ngoài mà backend hỗ trợ.
 * **Nguyên văn** từ `func.app.insight.sources.registry.list_sources()`.
 */
export const MOCK_INSIGHT_SOURCES: TsxSourceDescriptor[] = [
    {
        sourceId: 'SEC_EDGAR_XBRL',
        label: 'SEC EDGAR — XBRL company facts (US GAAP)',
        taxonomy: 'us-gaap',
        accountingStandard: 'US GAAP',
        currency: 'USD',
        periodGrain: 'FY (năm tài chính kết thúc 31/12 cho doanh nghiệp theo lịch năm)',
        endpointTemplate: 'https://data.sec.gov/api/xbrl/companyfacts/CIK{cik10}.json',
        sourceReference:
            'SEC EDGAR Application Programming Interfaces — https://www.sec.gov/search-filings/edgar-application-programming-interfaces ; ' +
            'dữ liệu: https://data.sec.gov/api/xbrl/companyfacts/ ; taxonomy: https://xbrl.fasb.org/',
        licenseNote:
            'Dữ liệu công khai của U.S. Securities and Exchange Commission. SEC yêu cầu client gửi kèm ' +
            '`User-Agent` mô tả người dùng và giới hạn tần suất truy cập (≤10 req/giây). Không nhúng secret; ' +
            'không đưa raw response ra frontend.',
        limitations:
            'Chỉ phủ doanh nghiệp **nộp báo cáo 10-K/10-Q/8-K** với XBRL đầy đủ (chủ yếu Mỹ). Kỳ lấy theo ' +
            '**năm tài chính** — doanh nghiệp có năm tài chính không theo lịch năm sẽ có `periodId` dạng ' +
            '`FY<endYear>` và `asOf` là ngày kết thúc năm tài chính thực tế. Không có dữ liệu thị trường ⇒ không ' +
            'tính được các biến thể Altman cần **giá trị thị trường** của vốn chủ.',
        requiredParams: [
            {
                name: 'cik',
                type: 'string',
                required: true,
                note: 'CIK 10 chữ số của doanh nghiệp (vd `0001652044` cho Alphabet Inc.).',
            },
            {name: 'maxPeriods', type: 'integer', required: false, note: 'Số kỳ tối đa lấy về (mặc định 8).'},
            {
                name: 'restated',
                type: 'boolean',
                required: false,
                note: 'false (mặc định) = số báo cáo gốc; true = bản cập nhật gần nhất.',
            },
        ],
        mappedCodes: [
            'DT', 'LNST', 'TS', 'VCSH', 'LN_GIU_LAI', 'EBIT', 'PBT', 'THUE', 'NO',
            'TS_NHANH', 'NO_NHANH', 'TIEN', 'AR', 'HANG_TON', 'NO_DAI_HAN', 'NO_DAI_HAN_NH', 'WC',
        ],
    },
]

/** Kết quả `POST /api/v1/insight/bctc/import` khi có khối `source`. */
export interface InsightImportResult {
    imported: number
    skippedCertified: number
    gaps: string[]
    dataStatus: TsxDataStatus
    sources: TsxSourceRef[]
    source?: TsxSourceRef
    entityName?: string
    entityRef?: string
    warnings?: string[]
    unmappedCodes?: string[]
}

/**
 * Provenance của kỳ lấy từ SEC EDGAR — **nguyên văn** shape `source` mà adapter
 * `func.app.insight.sources.sec_edgar` gắn vào mỗi kỳ.
 */
export const MOCK_SEC_SOURCE: TsxSourceRef = {
    sourceId: 'SEC_EDGAR_XBRL',
    sourceLabel: 'SEC EDGAR — XBRL company facts (US GAAP)',
    taxonomy: 'us-gaap',
    accountingStandard: 'US GAAP',
    currency: 'USD',
    periodGrain: 'FY',
    periodEnd: '2024-12-31',
    fiscalYearLabel: '2024',
    filedAt: '2025-02-05',
    latestFiledAt: '2025-02-05',
    accessionNumbers: ['0001652044-25-000014'],
    entityName: 'Alphabet Inc.',
    cik: '0001652044',
    tagMap: {
        DT: 'RevenueFromContractWithCustomerExcludingAssessedTax',
        LNST: 'NetIncomeLoss',
        TS: 'Assets',
        VCSH: 'StockholdersEquity',
    },
    valueBasis: 'as-reported',
}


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

// ═══════════════════════════════════════════════════════════════════════
// 10. POST /api/v1/insight/metric-detail → InsightService.metricDetail()
//
// ⚠ **Một hợp đồng duy nhất** cho màn *Chi tiết chỉ tiêu* (Metric Detail Workspace)
//   dùng chung cho 8 màn TSX. Nguồn bằng chứng backend:
//     - `uk.fn/fn.ctx/func/dom/insight/metric_detail.py`   → shape + builders
//     - `uk.fn/fn.ctx/func/dom/insight/metric_definitions.py` → registry chỉ tiêu
//     - `uk.fn/fn.ctx/func/dom/insight/period_compare.py`  → so sánh theo grain
// ═══════════════════════════════════════════════════════════════════════

/** Danh tính chỉ tiêu đang xem. */
export interface MetricIdentityDto {
    code: string
    label: string
    pack: string
    field: string
    unit: string
    scale: number
    displayUnit: string
    modelId: string
    description: string
}

/** Định nghĩa chỉ tiêu trong registry — `GET /api/v1/insight/metrics`. */
export interface MetricDefinitionDto {
    code: string
    label: string
    pack: string
    field: string
    unit: string
    scale: number
    displayUnit: string
    modelId: string
    description: string
    inputs: {code: string; label: string; role: string; unit: string}[]
    steps: {expression: string; resultField: string; note: string}[]
    dependsOn: string[]
}

/** Một điểm của chuỗi kỳ. */
export interface MetricPointDto {
    periodId: string
    value: number | null
    status: string
    reason: string | null
    unit: string
    scale: number
    dataStatus: TsxDataStatus
    /** `verified` · `partial` · `none` — mức độ truy vết được tới bản filing. */
    provenanceStatus: string
    sourceId: string | null
    certStatus: string
    grain: string
    warning: string | null
}

/** So sánh với 1 kỳ tham chiếu (kỳ trước / cùng kỳ năm trước). */
export interface MetricComparisonDto {
    kind: string
    periodId: string | null
    label: string
    value: number | null
    status: string
    reason: string | null
    delta: number | null
    deltaPct: number | null
    unit: string
    scale: number
    dataStatus: TsxDataStatus | null
}

/** Một dòng số liệu đầu vào của chỉ tiêu. */
export interface MetricInputDto {
    code: string
    label: string
    role: string
    unit: string
    value: number | null
    status: string
    reason: string | null
    sourceTag: string | null
    accession: string | null
    derived: boolean
    derivedRule: string | null
    sourceName: string | null
    filingUrl: string | null
}

/** Một bước phép tính — giá trị **do Domain tính sẵn**. */
export interface MetricStepDto {
    index: number
    expression: string
    resultField: string
    note: string
    value: number | null
    status: string
    unit: string
    scale: number
    reason: string | null
}

export interface MetricMatrixRowDto {
    code: string
    label: string
    /** `metric` (dòng dẫn xuất) | `source` (dòng số liệu nguồn). */
    kind: string
    unit: string
    scale: number
    field: string
}

export interface MetricMatrixCellDto {
    rowCode: string
    columnId: string
    value: number | null
    status: string
    reason: string | null
    dataStatus: TsxDataStatus
    unit: string
    scale: number
    sourceId: string | null
    warning: string | null
}

export interface MetricMatrixDto {
    columns: string[]
    rows: MetricMatrixRowDto[]
    cells: MetricMatrixCellDto[]
}

/** Một phép kiểm chứng — tái lập công thức từ giá trị trung gian. */
export interface ConsistencyCheckDto {
    checkId: string
    label: string
    /** `PASS` · `FAIL` · `SKIPPED`. */
    status: string
    expected: number | null
    actual: number | null
    tolerancePct: number
    note: string
}

export interface MetricDependenciesDto {
    dependsOn: string[]
    dependents: string[]
}

/** Một dòng số liệu **gốc** (raw fact) của kỳ. */
export interface SourceFactDto {
    internalCode: string
    tag: string | null
    unit: string | null
    value: number | null
    normalizedValue: number | null
    unitScale: number
    periodStart: string | null
    periodEnd: string | null
    accession: string | null
    form: string | null
    filed: string | null
    frame: string | null
    derived: boolean
    derivedRule: string | null
    sourceName: string | null
    filingUrl: string | null
}

/** Hợp đồng đầy đủ của màn *Chi tiết chỉ tiêu*. */
export interface MetricDetailDto {
    metric: MetricIdentityDto
    periodId: string
    value: TsxMetricDetail
    /** Giá trị đã nhân `scale` (để hiển thị) — `null` khi không tính được. */
    displayValue: number | null
    dataStatus: TsxDataStatus
    provenanceStatus: string
    certStatus: string
    source: TsxSourceRef | null
    history: MetricPointDto[]
    comparisons: MetricComparisonDto[]
    inputs: MetricInputDto[]
    steps: MetricStepDto[]
    sourceFacts: SourceFactDto[]
    matrix: MetricMatrixDto
    dependencies: MetricDependenciesDto
    consistency: ConsistencyCheckDto[]
    model: TsxModelProvenance
    warnings: string[]
}

// ── Registry chỉ tiêu (bản sao `func.dom.insight.metric_definitions`) ──

export interface MockMetricInputSpec {
    code: string
    label: string
    role: string
    unit: string
}

export interface MockMetricStepSpec {
    expression: string
    resultField: string
    note: string
}

export interface MockMetricDef {
    code: string
    label: string
    pack: 'dupont' | 'roic' | 'zscore'
    field: string
    unit: string
    scale: number
    displayUnit: string
    modelId: string
    description: string
    inputs: MockMetricInputSpec[]
    steps: MockMetricStepSpec[]
    dependsOn: string[]
}

const M = 'money'
const R = 'ratio'
const P = 'percent'
const S = 'score'

/** Bản sao nguyên văn `METRIC_DEFINITIONS` của backend. */
export const MOCK_METRIC_DEFINITIONS: Record<string, MockMetricDef> = {
    '#30.1': {
        code: '#30.1', label: 'Biên lợi nhuận ròng', pack: 'dupont', field: 'profitMargin',
        unit: R, scale: 100, displayUnit: '%', modelId: 'DUPONT_3STEP',
        description: 'Lợi nhuận sau thuế chia cho doanh thu thuần (phân số · hiển thị ×100).',
        inputs: [
            {code: 'LNST', label: 'Lợi nhuận sau thuế', role: 'numerator', unit: M},
            {code: 'DT', label: 'Doanh thu thuần', role: 'denominator', unit: M},
        ],
        steps: [{expression: 'LNST / DT', resultField: 'profitMargin', note: 'Biên lợi nhuận ròng'}],
        dependsOn: [],
    },
    '#30.2': {
        code: '#30.2', label: 'Vòng quay tài sản', pack: 'dupont', field: 'assetTurnover',
        unit: R, scale: 1, displayUnit: 'x', modelId: 'DUPONT_3STEP',
        description: 'Doanh thu thuần chia cho tổng tài sản (số dư cuối kỳ).',
        inputs: [
            {code: 'DT', label: 'Doanh thu thuần', role: 'numerator', unit: M},
            {code: 'TS', label: 'Tổng tài sản', role: 'denominator', unit: M},
        ],
        steps: [{expression: 'DT / TS', resultField: 'assetTurnover', note: 'Vòng quay tài sản'}],
        dependsOn: [],
    },
    '#30.3': {
        code: '#30.3', label: 'Đòn bẩy tài chính', pack: 'dupont', field: 'equityMultiplier',
        unit: R, scale: 1, displayUnit: 'x', modelId: 'DUPONT_3STEP',
        description: 'Tổng tài sản chia cho vốn chủ sở hữu (số dư cuối kỳ).',
        inputs: [
            {code: 'TS', label: 'Tổng tài sản', role: 'numerator', unit: M},
            {code: 'VCSH', label: 'Vốn chủ sở hữu', role: 'denominator', unit: M},
        ],
        steps: [{expression: 'TS / VCSH', resultField: 'equityMultiplier', note: 'Đòn bẩy tài chính'}],
        dependsOn: [],
    },
    '#30': {
        code: '#30', label: 'ROE', pack: 'dupont', field: 'roe',
        unit: R, scale: 100, displayUnit: '%', modelId: 'DUPONT_3STEP',
        description: 'Lợi nhuận trên vốn chủ sở hữu — phân rã 3 bước (phân số · hiển thị ×100).',
        inputs: [
            {code: 'LNST', label: 'Lợi nhuận sau thuế', role: 'operand', unit: M},
            {code: 'DT', label: 'Doanh thu thuần', role: 'operand', unit: M},
            {code: 'TS', label: 'Tổng tài sản', role: 'operand', unit: M},
            {code: 'VCSH', label: 'Vốn chủ sở hữu', role: 'operand', unit: M},
        ],
        steps: [
            {expression: 'LNST / DT', resultField: 'profitMargin', note: 'Bước 1 — Biên lợi nhuận ròng'},
            {expression: 'DT / TS', resultField: 'assetTurnover', note: 'Bước 2 — Vòng quay tài sản'},
            {expression: 'TS / VCSH', resultField: 'equityMultiplier', note: 'Bước 3 — Đòn bẩy tài chính'},
            {expression: 'profitMargin × assetTurnover × equityMultiplier', resultField: 'roe', note: 'Kết quả — ROE'},
        ],
        dependsOn: ['#30.1', '#30.2', '#30.3'],
    },
    '#234': {
        code: '#234', label: 'ROIC', pack: 'roic', field: 'roicPct',
        unit: P, scale: 1, displayUnit: '%', modelId: 'ROIC_DAMODARAN_2007',
        description: 'NOPAT chia cho vốn đầu tư sổ sách (đã tính theo phần trăm).',
        inputs: [
            {code: 'EBIT', label: 'Lợi nhuận trước lãi vay & thuế', role: 'operand', unit: M},
            {code: 'THUE', label: 'Chi phí thuế', role: 'operand', unit: M},
            {code: 'PBT', label: 'Lợi nhuận trước thuế', role: 'operand', unit: M},
            {code: 'VCSH', label: 'Vốn chủ sở hữu', role: 'operand', unit: M},
            {code: 'NO_DAI_HAN', label: 'Nợ vay & nợ dài hạn', role: 'operand', unit: M},
            {code: 'NO_DAI_HAN_NH', label: 'Nợ vay ngắn hạn', role: 'operand', unit: M},
            {code: 'TIEN', label: 'Tiền & tương đương tiền', role: 'operand', unit: M},
        ],
        steps: [
            {expression: 'EBIT × (1 − t)', resultField: 'nopat', note: 'NOPAT — t là thuế hiệu dụng nếu suy ra được'},
            {expression: 'IC = VCSH + nợ có trả lãi − TIEN', resultField: 'investedCapital', note: 'Vốn đầu tư (Damodaran)'},
            {expression: 'NOPAT / IC', resultField: 'roicPct', note: 'ROIC'},
        ],
        dependsOn: [],
    },
    '#233': {
        code: '#233', label: 'Spread ROIC−WACC', pack: 'roic', field: 'spreadPct',
        unit: P, scale: 1, displayUnit: '%', modelId: 'ROIC_DAMODARAN_2007',
        description: 'Chênh lệch giữa ROIC và WACC (đã tính theo phần trăm).',
        inputs: [
            {code: 'EBIT', label: 'Lợi nhuận trước lãi vay & thuế', role: 'operand', unit: M},
            {code: 'VCSH', label: 'Vốn chủ sở hữu', role: 'operand', unit: M},
            {code: 'NO_DAI_HAN', label: 'Nợ vay & nợ dài hạn', role: 'operand', unit: M},
            {code: 'TIEN', label: 'Tiền & tương đương tiền', role: 'operand', unit: M},
        ],
        steps: [
            {expression: 'NOPAT / IC', resultField: 'roicPct', note: 'ROIC'},
            {expression: 'roicPct − waccPct', resultField: 'spreadPct', note: 'Spread'},
        ],
        dependsOn: ['#234'],
    },
    '#141': {
        code: '#141', label: 'EVA', pack: 'roic', field: 'eva',
        unit: M, scale: 1, displayUnit: 'money', modelId: 'ROIC_DAMODARAN_2007',
        description: 'Giá trị kinh tế tạo ra — NOPAT trừ chi phí vốn (VND tuyệt đối).',
        inputs: [
            {code: 'EBIT', label: 'Lợi nhuận trước lãi vay & thuế', role: 'operand', unit: M},
            {code: 'VCSH', label: 'Vốn chủ sở hữu', role: 'operand', unit: M},
            {code: 'NO_DAI_HAN', label: 'Nợ vay & nợ dài hạn', role: 'operand', unit: M},
            {code: 'TIEN', label: 'Tiền & tương đương tiền', role: 'operand', unit: M},
        ],
        steps: [
            {expression: 'EBIT × (1 − t)', resultField: 'nopat', note: 'NOPAT'},
            {expression: 'IC = VCSH + nợ có trả lãi − TIEN', resultField: 'investedCapital', note: 'Vốn đầu tư (Damodaran)'},
            {expression: 'NOPAT − WACC × IC', resultField: 'eva', note: 'EVA'},
        ],
        dependsOn: ['#234'],
    },
    '#257': {
        code: '#257', label: 'Altman Z″', pack: 'zscore', field: 'z',
        unit: S, scale: 1, displayUnit: 'score', modelId: 'ALTMAN_Z_DOUBLE_PRIME_1995',
        description: 'Điểm phân đoạn phá sản Altman Z″ (1995) — 4 biến, X4 dùng sổ sách.',
        inputs: [
            {code: 'WC', label: 'Vốn công tác', role: 'operand', unit: M},
            {code: 'LN_GIU_LAI', label: 'Lợi nhuận giữ lại', role: 'operand', unit: M},
            {code: 'EBIT', label: 'Lợi nhuận trước lãi vay & thuế', role: 'operand', unit: M},
            {code: 'VCSH', label: 'Vốn chủ sở hữu', role: 'operand', unit: M},
            {code: 'NO', label: 'Tổng nợ phải trả', role: 'operand', unit: M},
            {code: 'TS', label: 'Tổng tài sản', role: 'operand', unit: M},
        ],
        steps: [
            {expression: '(TS_NHANH − NO_NHANH) / TS', resultField: 'x1', note: 'X1 — Vốn công tác / Tổng tài sản'},
            {expression: 'LN_GIU_LAI / TS', resultField: 'x2', note: 'X2 — Lợi nhuận giữ lại / Tổng tài sản'},
            {expression: 'EBIT / TS', resultField: 'x3', note: 'X3 — EBIT / Tổng tài sản'},
            {expression: 'VCSH / NO', resultField: 'x4', note: 'X4 — Vốn chủ sổ sách / Tổng nợ'},
            {expression: '3.25 + 6.56·X1 + 3.26·X2 + 6.72·X3 + 1.05·X4', resultField: 'z', note: 'Z″'},
        ],
        dependsOn: [],
    },
}

/**
 * Dòng số liệu demo — **sinh theo đúng công thức** của `InsightService.seedDemo()`
 * (backend), không chép tay ⇒ mock không lệch với backend.
 */
interface DemoSeed {
    dt?: number; lnst?: number; ts: number; vcsh: number
    wc: number; re: number; ebit: number; no: number
    tsN?: number; noN?: number; tien?: number; ar?: number; ap?: number; ic?: number
}

const DEMO_SEED: Record<string, DemoSeed> = {
    '2024-Q4': {dt: 140e9, lnst: 14e9, ts: 440e9, vcsh: 185e9, wc: 70e9, re: 55e9, ebit: 22e9, no: 255e9},
    '2025-Q1': {dt: 150e9, lnst: 16e9, ts: 450e9, vcsh: 190e9, wc: 68e9, re: 58e9, ebit: 24e9, no: 260e9},
    '2025-Q2': {dt: 158e9, lnst: 17.2e9, ts: 460e9, vcsh: 195e9, wc: 65e9, re: 60e9, ebit: 25e9, no: 265e9},
    '2025-Q3': {dt: 165e9, lnst: 18e9, ts: 470e9, vcsh: 200e9, wc: 62e9, re: 62e9, ebit: 26e9, no: 270e9},
    '2025-Q4': {dt: 175e9, lnst: 19.5e9, ts: 485e9, vcsh: 210e9, wc: 60e9, re: 65e9, ebit: 27e9, no: 275e9},
    // 2026-Q1 seed KHÔNG có LNST → thiếu pack DuPont
    '2026-Q1': {ts: 490e9, vcsh: 215e9, wc: 58e9, re: 68e9, ebit: 26e9, no: 275e9},
    '2026-Q2': {
        dt: 180e9, lnst: 40.7e9, ts: 500e9, vcsh: 220e9, wc: 55e9, re: 80e9, ebit: 24.5e9, no: 280e9,
        tsN: 150e9, noN: 95e9, tien: 154.23e9, ar: 45e9, ap: 28e9, ic: 137.37e9,
    },
}

/** Dòng số liệu demo theo kỳ — `internal code → giá trị` (VND). */
export const MOCK_INSIGHT_STATEMENTS: Record<string, Record<string, number>> = (() => {
    const out: Record<string, Record<string, number>> = {}
    for (const [pid, s] of Object.entries(DEMO_SEED)) {
        const row: Record<string, number> = {}
        if (s.dt !== undefined) row.DT = s.dt
        if (s.lnst !== undefined) row.LNST = s.lnst
        row.TS = s.ts
        row.VCSH = s.vcsh
        row.WC = s.wc
        row.LN_GIU_LAI = s.re
        row.EBIT = s.ebit
        row.NO = s.no
        row.TS_NHANH = s.tsN ?? s.ts * 0.35
        row.NO_NHANH = s.noN ?? Math.max(s.ts * 0.22, 1)
        row.TIEN = s.tien ?? s.ts * 0.08
        row.AR = s.ar ?? s.ts * 0.09
        row.AP = s.ap ?? s.ts * 0.055
        if (s.ic !== undefined) row.IC = s.ic
        out[pid] = row
    }
    return out
})()

/** Bảng ánh xạ `pack → mảng mock` — dùng để dựng lịch sử + ma trận. */
const MOCK_PACK_ROWS: Record<'dupont' | 'roic' | 'zscore', Record<string, unknown>[]> = {
    dupont: MOCK_INSIGHT_DUPONT as unknown as Record<string, unknown>[],
    roic: MOCK_INSIGHT_ROIC as unknown as Record<string, unknown>[],
    zscore: MOCK_INSIGHT_ZSCORE as unknown as Record<string, unknown>[],
}

function mockPackValues(pack: MockMetricDef['pack']): Map<string, Record<string, TsxMetricDetail>> {
    const out = new Map<string, Record<string, TsxMetricDetail>>()
    for (const row of MOCK_PACK_ROWS[pack]) {
        const r = row as unknown as {periodId: string; metrics?: Record<string, TsxMetricDetail>}
        out.set(r.periodId, r.metrics ?? {})
    }
    return out
}

const MOCK_PACK_PROVENANCE: Record<MockMetricDef['pack'], TsxModelProvenance> = {
    dupont: MOCK_DUPONT_PROVENANCE,
    roic: MOCK_ROIC_PROVENANCE,
    zscore: MOCK_ZSCORE_PROVENANCE,
}

function mockDataStatusOf(periodId: string): TsxDataStatus {
    return MOCK_INSIGHT_PERIODS.find(p => p.periodId === periodId)?.dataStatus ?? 'fixture'
}

function mockCertOf(periodId: string): string {
    return MOCK_INSIGHT_PERIODS.find(p => p.periodId === periodId)?.certStatus ?? 'Nháp'
}

/** Grain của `periodId` — khớp `func.dom.insight.period_compare`. */
function mockGrain(periodId: string): string {
    if (/^\d{4}(-FY)?$/.test(periodId)) return 'Y'
    if (/^\d{4}-Q[1-4]$/.test(periodId)) return 'Q'
    if (/^\d{4}-M?\d{2}$/.test(periodId)) return 'M'
    return 'UNKNOWN'
}

function mockPreviousPeriod(periodId: string): string | null {
    const fiscal = /^(\d{4})-FY$/.exec(periodId)
    if (fiscal) return `${Number(fiscal[1]) - 1}-FY`
    const quarter = /^(\d{4})-Q([1-4])$/.exec(periodId)
    if (quarter) {
        const year = Number(quarter[1])
        const q = Number(quarter[2])
        return q === 1 ? `${year - 1}-Q4` : `${year}-Q${q - 1}`
    }
    const month = /^(\d{4})-M?(\d{2})$/.exec(periodId)
    if (month) {
        const year = Number(month[1])
        const m = Number(month[2])
        return m === 1 ? `${year - 1}-${month[2]}` : `${year}-${String(m - 1).padStart(2, '0')}`
    }
    const year = /^(\d{4})$/.exec(periodId)
    if (year) return String(Number(year[1]) - 1)
    return null
}

function mockYoyPeriod(periodId: string): string | null {
    const fiscal = /^(\d{4})-FY$/.exec(periodId)
    if (fiscal) return `${Number(fiscal[1]) - 1}-FY`
    const quarter = /^(\d{4})-Q([1-4])$/.exec(periodId)
    if (quarter) return `${Number(quarter[1]) - 1}-Q${quarter[2]}`
    const month = /^(\d{4})-M?(\d{2})$/.exec(periodId)
    if (month) return `${Number(month[1]) - 1}-${month[2]}`
    const year = /^(\d{4})$/.exec(periodId)
    if (year) return String(Number(year[1]) - 1)
    return null
}

/**
 * Danh mục chỉ tiêu mà workspace hỗ trợ — `GET /api/v1/insight/metrics`.
 * Bản sao nguyên văn `METRIC_DEFINITIONS` của backend.
 */
export const MOCK_METRIC_DEFINITIONS_LIST: MetricDefinitionDto[] = Object.values(
    MOCK_METRIC_DEFINITIONS,
).map(d => ({
    code: d.code,
    label: d.label,
    pack: d.pack,
    field: d.field,
    unit: d.unit,
    scale: d.scale,
    displayUnit: d.displayUnit,
    modelId: d.modelId,
    description: d.description,
    inputs: d.inputs.map(i => ({...i})),
    steps: d.steps.map(s => ({...s})),
    dependsOn: [...d.dependsOn],
}))

/**
 * Dựng payload `metric-detail` cho chế độ mock.
 *
 * ⚠ **Trung thực**: dữ liệu demo **không** có dòng số liệu gốc ⇒
 *   `provenanceStatus = 'none'` và `sourceFacts = []` — không bịa filing/accession.
 */
export function buildMockMetricDetail(metricCode: string, periodId?: string): MetricDetailDto {
    const def = MOCK_METRIC_DEFINITIONS[metricCode.startsWith('#') ? metricCode : `#${metricCode}`]
    if (!def) {
        throw new Error(`[tsxApi] MOCK: chỉ tiêu "${metricCode}" không có trong registry`)
    }
    const packValues = mockPackValues(def.pack)
    const periodIds = [...packValues.keys()].sort()

    const pointOf = (pid: string): MetricPointDto => {
        const metrics = packValues.get(pid) ?? {}
        const m = metrics[def.field]
        return {
            periodId: pid,
            value: m?.value ?? null,
            status: m?.status ?? 'MISSING_INPUT',
            reason: m?.reason ?? 'PACK_INCOMPLETE',
            unit: m?.unit ?? def.unit,
            scale: m?.scale ?? def.scale,
            dataStatus: mockDataStatusOf(pid),
            provenanceStatus: 'none',
            sourceId: FIXTURE_SOURCE.sourceId ?? null,
            certStatus: mockCertOf(pid),
            grain: mockGrain(pid),
            warning: null,
        }
    }

    const history = periodIds.map(pointOf)
    const current = periodId ?? history[history.length - 1]?.periodId ?? ''
    const currentPoint = history.find(p => p.periodId === current) ?? history[history.length - 1]
    const currentMetrics = packValues.get(currentPoint.periodId) ?? {}
    const currentMetric = currentMetrics[def.field]

    const comparisonOf = (kind: string, targetId: string | null, label: string): MetricComparisonDto => {
        const base = {
            kind, periodId: targetId, label, unit: currentPoint.unit, scale: currentPoint.scale,
        }
        if (!targetId || mockGrain(targetId) !== currentPoint.grain) {
            return {
                ...base, value: null, status: 'NOT_COMPARABLE', reason: 'NOT_COMPARABLE',
                delta: null, deltaPct: null, dataStatus: null,
            }
        }
        const ref = history.find(p => p.periodId === targetId)
        if (!ref) {
            return {
                ...base, value: null, status: 'MISSING_INPUT', reason: 'MISSING_INPUT',
                delta: null, deltaPct: null, dataStatus: null,
            }
        }
        const delta =
            currentPoint.value !== null && ref.value !== null ? currentPoint.value - ref.value : null
        const deltaPct =
            currentPoint.value !== null && ref.value !== null && ref.value !== 0
                ? ((currentPoint.value - ref.value) / Math.abs(ref.value)) * 100
                : null
        return {
            ...base, value: ref.value, status: ref.status, reason: ref.reason,
            delta, deltaPct, dataStatus: ref.dataStatus,
        }
    }

    const comparisons = [
        comparisonOf('PREVIOUS', mockPreviousPeriod(currentPoint.periodId), 'Kỳ trước liền kề'),
        comparisonOf('YOY', mockYoyPeriod(currentPoint.periodId), 'Cùng kỳ năm trước'),
    ]

    const statements = MOCK_INSIGHT_STATEMENTS[currentPoint.periodId] ?? {}
    const inputs: MetricInputDto[] = def.inputs.map(spec => {
        const value = statements[spec.code] ?? null
        return {
            code: spec.code,
            label: spec.label,
            role: spec.role,
            unit: spec.unit,
            value,
            status: value === null ? 'MISSING_INPUT' : 'OK',
            reason: value === null ? 'MISSING_INPUT' : null,
            sourceTag: null,
            accession: null,
            derived: spec.code === 'WC',
            derivedRule: spec.code === 'WC' ? 'WC = TS_NHANH − NO_NHANH' : null,
            sourceName: null,
            filingUrl: null,
        }
    })

    const steps: MetricStepDto[] = def.steps.map((step, index) => {
        const m = currentMetrics[step.resultField]
        return {
            index: index + 1,
            expression: step.expression,
            resultField: step.resultField,
            note: step.note,
            value: m?.value ?? null,
            status: m?.status ?? 'MISSING_INPUT',
            unit: m?.unit ?? def.unit,
            scale: m?.scale ?? def.scale,
            reason: m?.reason ?? 'MISSING_INPUT',
        }
    })

    // ── ma trận ───────────────────────────────────────────────────────
    const derivedCodes = [def.code, ...def.dependsOn]
    const rows: MetricMatrixRowDto[] = []
    for (const code of derivedCodes) {
        const d = MOCK_METRIC_DEFINITIONS[code]
        if (!d) continue
        rows.push({
            code: d.code, label: d.label, kind: 'metric', unit: d.unit, scale: d.scale, field: d.field,
        })
    }
    for (const spec of def.inputs) {
        rows.push({
            code: spec.code, label: spec.label, kind: 'source', unit: spec.unit, scale: 1, field: spec.code,
        })
    }
    const cells: MetricMatrixCellDto[] = []
    for (const column of periodIds) {
        for (const row of rows) {
            if (row.kind === 'metric') {
                const d = MOCK_METRIC_DEFINITIONS[row.code]
                const m = d ? (mockPackValues(d.pack).get(column) ?? {})[d.field] : undefined
                cells.push({
                    rowCode: row.code,
                    columnId: column,
                    value: m?.value ?? null,
                    status: m?.status ?? 'MISSING_INPUT',
                    reason: m?.reason ?? 'MISSING_INPUT',
                    dataStatus: mockDataStatusOf(column),
                    unit: row.unit,
                    scale: row.scale,
                    sourceId: FIXTURE_SOURCE.sourceId ?? null,
                    warning: null,
                })
            } else {
                const raw = (MOCK_INSIGHT_STATEMENTS[column] ?? {})[row.code] ?? null
                cells.push({
                    rowCode: row.code,
                    columnId: column,
                    value: raw,
                    status: raw === null ? 'MISSING_INPUT' : 'OK',
                    reason: raw === null ? 'MISSING_INPUT' : null,
                    dataStatus: mockDataStatusOf(column),
                    unit: row.unit,
                    scale: 1,
                    sourceId: FIXTURE_SOURCE.sourceId ?? null,
                    warning: null,
                })
            }
        }
    }
    const matrix: MetricMatrixDto = {columns: periodIds, rows, cells}

    // ── kiểm chứng ────────────────────────────────────────────────────
    const consistency: ConsistencyCheckDto[] = []
    const val = (field: string): number | null => currentMetrics[field]?.value ?? null
    const close = (a: number, b: number): boolean =>
        Math.abs(a - b) <= 1e-6 * Math.max(Math.abs(a), Math.abs(b), 1)
    const check = (
        checkId: string, label: string, expected: number | null, actual: number | null, note: string,
    ): void => {
        if (expected === null || actual === null) {
            consistency.push({checkId, label, status: 'SKIPPED', expected, actual, tolerancePct: 0.0001, note})
            return
        }
        consistency.push({
            checkId, label, status: close(expected, actual) ? 'PASS' : 'FAIL',
            expected, actual, tolerancePct: 0.0001, note,
        })
    }
    if (def.pack === 'dupont') {
        const pm = val('profitMargin'), at = val('assetTurnover'), em = val('equityMultiplier')
        check(
            'dupont-product',
            'Biên LN ròng × Vòng quay × Đòn bẩy = ROE',
            pm !== null && at !== null && em !== null ? pm * at * em : null,
            val('roe'),
            'Tái lập DuPont 3 bước từ các giá trị trung gian của cùng kỳ.',
        )
    } else if (def.pack === 'roic') {
        const nopat = val('nopat'), ic = val('investedCapital')
        check('roic-ratio', 'NOPAT / IC × 100 = ROIC',
            nopat !== null && ic ? (nopat / ic) * 100 : null, val('roicPct'),
            'Tái lập ROIC theo Damodaran (IC = vốn chủ + nợ có trả lãi − tiền).')
        const roic = val('roicPct'), wacc = val('waccPct')
        check('spread-bridge', 'ROIC − WACC = Spread',
            roic !== null && wacc !== null ? roic - wacc : null, val('spreadPct'),
            'Spread là chênh lệch ROIC so với chi phí vốn.')
        check('eva-bridge', 'NOPAT − WACC × IC = EVA',
            nopat !== null && wacc !== null && ic !== null ? nopat - (wacc / 100) * ic : null,
            val('eva'), 'EVA là giá trị kinh tế tạo ra sau khi trừ chi phí vốn.')
    } else {
        const xs = [val('x1'), val('x2'), val('x3'), val('x4')]
        check('altman-z', '3.25 + 6.56·X1 + 3.26·X2 + 6.72·X3 + 1.05·X4 = Z″',
            xs.every(x => x !== null)
                ? 3.25 + 6.56 * xs[0]! + 3.26 * xs[1]! + 6.72 * xs[2]! + 1.05 * xs[3]!
                : null,
            val('z'), 'Tái lập Altman Z″ (1995) — biến thể dùng vốn chủ sổ sách.')
    }
    consistency.push({
        checkId: 'recompute-from-raw-facts',
        label: 'Tái tính từ dòng số liệu gốc',
        status: 'SKIPPED',
        expected: null,
        actual: currentMetric?.value ?? null,
        tolerancePct: 0.0001,
        note: 'Kỳ không giữ dòng số liệu gốc — không kiểm chứng được.',
    })

    const dependents = Object.values(MOCK_METRIC_DEFINITIONS)
        .filter(d => d.dependsOn.includes(def.code))
        .map(d => d.code)

    return {
        metric: {
            code: def.code, label: def.label, pack: def.pack, field: def.field,
            unit: def.unit, scale: def.scale, displayUnit: def.displayUnit,
            modelId: def.modelId, description: def.description,
        },
        periodId: currentPoint.periodId,
        value: {
            value: currentMetric?.value ?? null,
            status: currentMetric?.status ?? 'MISSING_INPUT',
            reason: currentMetric?.reason ?? 'MISSING_INPUT',
            unit: currentMetric?.unit ?? def.unit,
            scale: currentMetric?.scale ?? def.scale,
            method: currentMetric?.method ?? null,
        },
        displayValue:
            currentMetric?.value === null || currentMetric?.value === undefined
                ? null
                : currentMetric.value * (currentMetric.scale ?? def.scale),
        dataStatus: mockDataStatusOf(currentPoint.periodId),
        provenanceStatus: 'none',
        certStatus: mockCertOf(currentPoint.periodId),
        source: FIXTURE_SOURCE,
        history,
        comparisons,
        inputs,
        steps,
        // ⚠ Demo seed **không** giữ raw fact ⇒ không bịa dòng nguồn.
        sourceFacts: [],
        matrix,
        dependencies: {dependsOn: [...def.dependsOn], dependents},
        consistency,
        model: MOCK_PACK_PROVENANCE[def.pack],
        warnings: [
            'Kỳ này chỉ còn giá trị đã chuẩn hoá — không giữ dòng số liệu gốc để truy vết.',
            'Dữ liệu demo/mô phỏng — không dùng để kết luận nghiệp vụ.',
        ],
    }
}
