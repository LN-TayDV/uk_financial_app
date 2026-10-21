/**
 * tsxMetricDetail — **Metric Detail Workspace**: logic + i18n dùng chung cho 8 màn TSX.
 *
 * Vì sao cần một module dùng chung
 * -------------------------------
 * 8 màn TSX đều cần nhìn **cùng một** chỉ tiêu nhưng mỗi màn chỉ thấy một phần.
 * Nếu mỗi màn tự dựng, contract sẽ lệch nhau (một màn gọi `/dupont`, màn khác gọi
 * `/roic`, màn thứ ba tự tính lại Δ%) ⇒ cùng một con số sẽ hiện khác nhau giữa các màn.
 *
 * Vì vậy:
 * - **Một** endpoint: `POST /api/v1/insight/metric-detail` (`InsightService.metricDetail`).
 * - **Một** hợp đồng: `MetricDetailDto` (`services/tsxFixtures.ts` — bản sao nguyên văn
 *   `func.dom.insight.metric_detail`).
 * - **Một** bộ nhãn: namespace i18n `TSXMD_` (dưới đây) + generator
 *   `scripts/gen-tsx-i18n.mjs` xuất ra `.claude/screens/TSX/_shared/i18n/{vi,en}.json`.
 *
 * ⚠ **Thiếu dữ liệu ≠ 0**: mọi ô hiển thị `—` + lý do (`status`/`reason` là mã ổn định).
 * ⚠ **Không bịa dữ liệu nguồn**: `sourceFacts` rỗng ⇒ `provenanceStatus = none` +
 *   cảnh báo tương ứng — không dựng filing/accession giả.
 */

import {computed, ref} from 'vue'
import {currentLang} from '@/composables/useLanguage'
import {getMetricDetail, getMetricDefinitions} from '@/services/tsxApi'
import type {
    MetricDetailDto,
    MetricDefinitionDto,
} from '@/services/tsxFixtures'

export type {
    MetricDetailDto,
    MetricDefinitionDto,
} from '@/services/tsxFixtures'

// ═══════════════════════════════════════════════════════════════════════
// Types
// ═══════════════════════════════════════════════════════════════════════

export type TsxDetailTab =
    | 'overview'
    | 'history'
    | 'chart'
    | 'inputs'
    | 'matrix'
    | 'formula'
    | 'source'
    | 'provenance'

export type TsxDetailState = 'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR'

export interface TsxDetailTabDef {
    key: TsxDetailTab
    /** Khoá i18n trong namespace `TSXMD_` — luôn thuộc `I18nKey` để không lệch vi/en. */
    labelKey: I18nKey
}

export const TSX_DETAIL_TABS: TsxDetailTabDef[] = [
    {key: 'overview', labelKey: 'TSXMD_TAB_OVERVIEW'},
    {key: 'history', labelKey: 'TSXMD_TAB_HISTORY'},
    {key: 'chart', labelKey: 'TSXMD_TAB_CHART'},
    {key: 'inputs', labelKey: 'TSXMD_TAB_INPUTS'},
    {key: 'matrix', labelKey: 'TSXMD_TAB_MATRIX'},
    {key: 'formula', labelKey: 'TSXMD_TAB_FORMULA'},
    {key: 'source', labelKey: 'TSXMD_TAB_SOURCE'},
    {key: 'provenance', labelKey: 'TSXMD_TAB_PROVENANCE'},
]

// ═══════════════════════════════════════════════════════════════════════
// i18n — namespace `TSXMD_` (dùng chung 8 màn)
// ═══════════════════════════════════════════════════════════════════════

export const i18n = {
    vi: {
        TSXMD_TITLE: 'Chi tiết chỉ tiêu',
        TSXMD_CLOSE: 'Đóng',
        TSXMD_LOADING: 'Đang tải chi tiết chỉ tiêu…',
        TSXMD_ERROR: 'Không tải được chi tiết chỉ tiêu',
        TSXMD_RETRY: 'Thử lại',
        TSXMD_NO_VALUE: '—',
        TSXMD_PICKER_TITLE: 'Chọn chỉ tiêu để xem chi tiết',
        TSXMD_PICKER_HINT: 'Màn này không hiển thị giá trị chỉ tiêu — chọn một chỉ tiêu để mở workspace.',
        TSXMD_PICKER_EMPTY: 'Chưa có chỉ tiêu nào được hỗ trợ.',
        TSXMD_TAB_OVERVIEW: 'Tổng quan',
        TSXMD_TAB_HISTORY: 'Lịch sử',
        TSXMD_TAB_CHART: 'Biểu đồ',
        TSXMD_TAB_INPUTS: 'Bảng đầu vào',
        TSXMD_TAB_MATRIX: 'Ma trận',
        TSXMD_TAB_FORMULA: 'Công thức',
        TSXMD_TAB_SOURCE: 'Dữ liệu nguồn',
        TSXMD_TAB_PROVENANCE: 'Provenance',
        TSXMD_SECTION_VALUE: 'Giá trị',
        TSXMD_SECTION_COMPARISON: 'So sánh',
        TSXMD_SECTION_DATA_STATUS: 'Trạng thái dữ liệu',
        TSXMD_SECTION_WARNINGS: 'Cảnh báo',
        TSXMD_SECTION_INPUTS: 'Dòng số liệu đầu vào',
        TSXMD_SECTION_STEPS: 'Các bước tính',
        TSXMD_SECTION_MATRIX: 'Ma trận chỉ tiêu × kỳ',
        TSXMD_SECTION_SOURCE_FACTS: 'Dòng số liệu gốc',
        TSXMD_SECTION_MODEL: 'Mô hình & công thức',
        TSXMD_SECTION_CHECKS: 'Kiểm chứng phép tính',
        TSXMD_SECTION_DEPENDENCIES: 'Quan hệ phụ thuộc',
        TSXMD_SECTION_PERIOD_SOURCE: 'Nguồn của kỳ',
        TSXMD_COL_PERIOD: 'Kỳ',
        TSXMD_COL_VALUE: 'Giá trị',
        TSXMD_COL_STATUS: 'Trạng thái',
        TSXMD_COL_ROLE: 'Vai trò',
        TSXMD_COL_CODE: 'Mã',
        TSXMD_COL_LABEL: 'Nhãn',
        TSXMD_COL_UNIT: 'Đơn vị',
        TSXMD_COL_EXPRESSION: 'Biểu thức',
        TSXMD_COL_RESULT: 'Kết quả',
        TSXMD_COL_NOTE: 'Diễn giải',
        TSXMD_COL_TAG: 'Tag nguồn',
        TSXMD_COL_ACCESSION: 'Số báo cáo',
        TSXMD_COL_FILED: 'Ngày công bố',
        TSXMD_COL_DERIVED: 'Suy diễn',
        TSXMD_COL_FILING: 'Bản filing',
        TSXMD_COL_SOURCE: 'Nguồn',
        TSXMD_COL_REFERENCE: 'Tài liệu gốc',
        TSXMD_COL_SCOPE: 'Phạm vi',
        TSXMD_COL_LIMIT: 'Giới hạn',
        TSXMD_COL_CHECK: 'Phép kiểm chứng',
        TSXMD_COL_EXPECTED: 'Kỳ vọng',
        TSXMD_COL_ACTUAL: 'Thực tế',
        TSXMD_DEPENDS_ON: 'Tiêu thụ',
        TSXMD_DEPENDENTS: 'Được dùng bởi',
        TSXMD_ROLE_NUMERATOR: 'Tử số',
        TSXMD_ROLE_DENOMINATOR: 'Mẫu số',
        TSXMD_ROLE_OPERAND: 'Toán hạng',
        TSXMD_ROLE_RESULT: 'Kết quả',
        TSXMD_UNIT_MONEY: 'Tiền',
        TSXMD_UNIT_RATIO: 'Hệ số',
        TSXMD_UNIT_PERCENT: 'Phần trăm',
        TSXMD_UNIT_SCORE: 'Điểm',
        TSXMD_DATA_REAL: 'Dữ liệu thật',
        TSXMD_DATA_FIXTURE: 'Dữ liệu mô phỏng',
        TSXMD_DATA_PARTIAL: 'Thiếu pack dữ liệu',
        TSXMD_DATA_EMPTY: 'Chưa có dữ liệu',
        TSXMD_PROV_VERIFIED: 'Truy vết được tới bản filing',
        TSXMD_PROV_PARTIAL: 'Truy vết chưa đầy đủ',
        TSXMD_PROV_NONE: 'Không có dòng số liệu gốc',
        TSXMD_CHECK_PASS: 'Khớp',
        TSXMD_CHECK_FAIL: 'Lệch',
        TSXMD_CHECK_SKIPPED: 'Không kiểm chứng được',
        TSXMD_STATUS_OK: 'Có giá trị',
        TSXMD_STATUS_NOT_APPLICABLE: 'Không áp dụng',
        TSXMD_STATUS_MISSING_INPUT: 'Thiếu đầu vào',
        TSXMD_STATUS_ZERO_DENOMINATOR: 'Mẫu số bằng 0',
        TSXMD_REASON_MISSING_INPUT: 'Thiếu dữ liệu đầu vào',
        TSXMD_REASON_PACK_INCOMPLETE: 'Kỳ thiếu pack dữ liệu bắt buộc',
        TSXMD_REASON_ZERO_DENOMINATOR: 'Mẫu số bằng 0 — không chia được',
        TSXMD_REASON_NOT_COMPARABLE: 'Không so sánh được (khác grain kỳ)',
        TSXMD_REASON_NEGATIVE_EQUITY: 'Vốn chủ âm — chỉ tiêu không áp dụng',
        TSXMD_REASON_ZERO_EQUITY: 'Vốn chủ bằng 0 — không chia được',
        TSXMD_REASON_NON_POSITIVE_ASSETS: 'Tổng tài sản không dương',
        TSXMD_REASON_NON_POSITIVE_REVENUE: 'Doanh thu không dương',
        TSXMD_REASON_NEGATIVE_INVESTED_CAPITAL: 'Vốn đầu tư không dương',
        TSXMD_REASON_MISSING_EBIT: 'Thiếu EBIT',
        TSXMD_REASON_NO_WACC: 'Chưa có tham số WACC',
        TSXMD_NO_SOURCE_FACTS: 'Kỳ này không giữ dòng số liệu gốc — không có bảng dữ liệu nguồn để hiển thị.',
        TSXMD_EMPTY_MATRIX: 'Chưa có dữ liệu để dựng ma trận.',
        TSXMD_HISTORY_HINT: 'Chuỗi kỳ theo trục thời gian — thiếu dữ liệu hiển thị “—” kèm lý do.',
        TSXMD_MATRIX_HINT: 'Dòng dẫn xuất (chỉ tiêu) và dòng nguồn (số liệu gốc) theo từng kỳ.',
        TSXMD_CHART_HINT: 'Biểu đồ dùng đúng chuỗi kỳ của bảng Lịch sử — bấm 1 điểm để mở kỳ đó.',
        TSXMD_CHART_SINGLE_POINT: 'Chỉ có 1 kỳ có giá trị — chưa đủ để vẽ xu hướng.',
        TSXMD_CHART_EMPTY: 'Chưa có kỳ nào có giá trị để vẽ biểu đồ.',
        TSXMD_HISTORY_SINGLE_POINT: 'Chỉ có 1 kỳ trong chuỗi — chưa có lịch sử để so sánh.',
        TSXMD_FILTER_SOURCE: 'Lọc theo mã, tag hoặc số báo cáo',
        TSXMD_FILTER_EMPTY: 'Không có dòng nào khớp bộ lọc.',
        TSXMD_SORT_HINT: 'Bấm tiêu đề cột để sắp xếp.',
        TSXMD_OPEN_METRIC: 'Mở chỉ tiêu này trong workspace',
        TSXMD_MATRIX_CELL_HINT: 'Bấm 1 ô của dòng chỉ tiêu để mở chỉ tiêu đó tại kỳ của ô.',
    },
    en: {
        TSXMD_TITLE: 'Metric detail',
        TSXMD_CLOSE: 'Close',
        TSXMD_LOADING: 'Loading the metric detail…',
        TSXMD_ERROR: 'Could not load the metric detail',
        TSXMD_RETRY: 'Retry',
        TSXMD_NO_VALUE: '—',
        TSXMD_PICKER_TITLE: 'Pick a metric to inspect',
        TSXMD_PICKER_HINT: 'This screen shows no metric value — pick a metric to open the workspace.',
        TSXMD_PICKER_EMPTY: 'No metric is supported yet.',
        TSXMD_TAB_OVERVIEW: 'Overview',
        TSXMD_TAB_HISTORY: 'History',
        TSXMD_TAB_CHART: 'Chart',
        TSXMD_TAB_INPUTS: 'Input table',
        TSXMD_TAB_MATRIX: 'Matrix',
        TSXMD_TAB_FORMULA: 'Formula',
        TSXMD_TAB_SOURCE: 'Source data',
        TSXMD_TAB_PROVENANCE: 'Provenance',
        TSXMD_SECTION_VALUE: 'Value',
        TSXMD_SECTION_COMPARISON: 'Comparison',
        TSXMD_SECTION_DATA_STATUS: 'Data status',
        TSXMD_SECTION_WARNINGS: 'Warnings',
        TSXMD_SECTION_INPUTS: 'Input rows',
        TSXMD_SECTION_STEPS: 'Computation steps',
        TSXMD_SECTION_MATRIX: 'Metric × period matrix',
        TSXMD_SECTION_SOURCE_FACTS: 'Raw source rows',
        TSXMD_SECTION_MODEL: 'Model & formula',
        TSXMD_SECTION_CHECKS: 'Formula verification',
        TSXMD_SECTION_DEPENDENCIES: 'Dependencies',
        TSXMD_SECTION_PERIOD_SOURCE: 'Source of the period',
        TSXMD_COL_PERIOD: 'Period',
        TSXMD_COL_VALUE: 'Value',
        TSXMD_COL_STATUS: 'Status',
        TSXMD_COL_ROLE: 'Role',
        TSXMD_COL_CODE: 'Code',
        TSXMD_COL_LABEL: 'Label',
        TSXMD_COL_UNIT: 'Unit',
        TSXMD_COL_EXPRESSION: 'Expression',
        TSXMD_COL_RESULT: 'Result',
        TSXMD_COL_NOTE: 'Explanation',
        TSXMD_COL_TAG: 'Source tag',
        TSXMD_COL_ACCESSION: 'Accession',
        TSXMD_COL_FILED: 'Filed on',
        TSXMD_COL_DERIVED: 'Derived',
        TSXMD_COL_FILING: 'Filing',
        TSXMD_COL_SOURCE: 'Source',
        TSXMD_COL_REFERENCE: 'Reference',
        TSXMD_COL_SCOPE: 'Scope',
        TSXMD_COL_LIMIT: 'Limitations',
        TSXMD_COL_CHECK: 'Verification',
        TSXMD_COL_EXPECTED: 'Expected',
        TSXMD_COL_ACTUAL: 'Actual',
        TSXMD_DEPENDS_ON: 'Consumes',
        TSXMD_DEPENDENTS: 'Used by',
        TSXMD_ROLE_NUMERATOR: 'Numerator',
        TSXMD_ROLE_DENOMINATOR: 'Denominator',
        TSXMD_ROLE_OPERAND: 'Operand',
        TSXMD_ROLE_RESULT: 'Result',
        TSXMD_UNIT_MONEY: 'Money',
        TSXMD_UNIT_RATIO: 'Ratio',
        TSXMD_UNIT_PERCENT: 'Percent',
        TSXMD_UNIT_SCORE: 'Score',
        TSXMD_DATA_REAL: 'Real data',
        TSXMD_DATA_FIXTURE: 'Simulated data',
        TSXMD_DATA_PARTIAL: 'Missing data pack',
        TSXMD_DATA_EMPTY: 'No data',
        TSXMD_PROV_VERIFIED: 'Traceable to the filing',
        TSXMD_PROV_PARTIAL: 'Traceability is incomplete',
        TSXMD_PROV_NONE: 'No raw source rows',
        TSXMD_CHECK_PASS: 'Match',
        TSXMD_CHECK_FAIL: 'Mismatch',
        TSXMD_CHECK_SKIPPED: 'Not verifiable',
        TSXMD_STATUS_OK: 'Has a value',
        TSXMD_STATUS_NOT_APPLICABLE: 'Not applicable',
        TSXMD_STATUS_MISSING_INPUT: 'Missing input',
        TSXMD_STATUS_ZERO_DENOMINATOR: 'Zero denominator',
        TSXMD_REASON_MISSING_INPUT: 'Missing input data',
        TSXMD_REASON_PACK_INCOMPLETE: 'Period lacks the mandatory data pack',
        TSXMD_REASON_ZERO_DENOMINATOR: 'Zero denominator — cannot divide',
        TSXMD_REASON_NOT_COMPARABLE: 'Not comparable (different period grain)',
        TSXMD_REASON_NEGATIVE_EQUITY: 'Negative equity — metric not applicable',
        TSXMD_REASON_ZERO_EQUITY: 'Zero equity — cannot divide',
        TSXMD_REASON_NON_POSITIVE_ASSETS: 'Total assets are not positive',
        TSXMD_REASON_NON_POSITIVE_REVENUE: 'Revenue is not positive',
        TSXMD_REASON_NEGATIVE_INVESTED_CAPITAL: 'Invested capital is not positive',
        TSXMD_REASON_MISSING_EBIT: 'Missing EBIT',
        TSXMD_REASON_NO_WACC: 'No WACC parameter available',
        TSXMD_NO_SOURCE_FACTS: 'This period keeps no raw source rows — there is no source table to show.',
        TSXMD_EMPTY_MATRIX: 'No data to build the matrix.',
        TSXMD_HISTORY_HINT: 'Period series on the time axis — missing figures show “—” with a reason.',
        TSXMD_MATRIX_HINT: 'Derived rows (metrics) and source rows (raw figures) per period.',
        TSXMD_CHART_HINT: 'The chart uses the exact period series of the History table — click a point to open that period.',
        TSXMD_CHART_SINGLE_POINT: 'Only 1 period carries a value — not enough to draw a trend.',
        TSXMD_CHART_EMPTY: 'No period carries a value yet — nothing to plot.',
        TSXMD_HISTORY_SINGLE_POINT: 'The series holds a single period — there is no history to compare.',
        TSXMD_FILTER_SOURCE: 'Filter by code, tag or accession',
        TSXMD_FILTER_EMPTY: 'No row matches the filter.',
        TSXMD_SORT_HINT: 'Click a column header to sort.',
        TSXMD_OPEN_METRIC: 'Open this metric in the workspace',
        TSXMD_MATRIX_CELL_HINT: 'Click a cell of a metric row to open that metric for the cell period.',
    },
} as const

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

// ═══════════════════════════════════════════════════════════════════════
// Helpers hiển thị
// ═══════════════════════════════════════════════════════════════════════

const REASON_KEYS: Record<string, I18nKey> = {
    MISSING_INPUT: 'TSXMD_REASON_MISSING_INPUT',
    PACK_INCOMPLETE: 'TSXMD_REASON_PACK_INCOMPLETE',
    ZERO_DENOMINATOR: 'TSXMD_REASON_ZERO_DENOMINATOR',
    NOT_COMPARABLE: 'TSXMD_REASON_NOT_COMPARABLE',
    NEGATIVE_EQUITY: 'TSXMD_REASON_NEGATIVE_EQUITY',
    ZERO_EQUITY: 'TSXMD_REASON_ZERO_EQUITY',
    NON_POSITIVE_ASSETS: 'TSXMD_REASON_NON_POSITIVE_ASSETS',
    NON_POSITIVE_REVENUE: 'TSXMD_REASON_NON_POSITIVE_REVENUE',
    NEGATIVE_INVESTED_CAPITAL: 'TSXMD_REASON_NEGATIVE_INVESTED_CAPITAL',
    MISSING_EBIT: 'TSXMD_REASON_MISSING_EBIT',
    NO_WACC: 'TSXMD_REASON_NO_WACC',
}

const STATUS_KEYS: Record<string, I18nKey> = {
    OK: 'TSXMD_STATUS_OK',
    NOT_APPLICABLE: 'TSXMD_STATUS_NOT_APPLICABLE',
    MISSING_INPUT: 'TSXMD_STATUS_MISSING_INPUT',
    ZERO_DENOMINATOR: 'TSXMD_STATUS_ZERO_DENOMINATOR',
}

const ROLE_KEYS: Record<string, I18nKey> = {
    numerator: 'TSXMD_ROLE_NUMERATOR',
    denominator: 'TSXMD_ROLE_DENOMINATOR',
    operand: 'TSXMD_ROLE_OPERAND',
    result: 'TSXMD_ROLE_RESULT',
}

const UNIT_KEYS: Record<string, I18nKey> = {
    money: 'TSXMD_UNIT_MONEY',
    ratio: 'TSXMD_UNIT_RATIO',
    percent: 'TSXMD_UNIT_PERCENT',
    score: 'TSXMD_UNIT_SCORE',
}

/** Dịch mã lý do ổn định — lý do lạ → trả nguyên mã (không đoán). */
export function reasonLabel(reason: string | null): string {
    if (!reason) return ''
    const key = REASON_KEYS[reason]
    return key ? t(key) : reason
}

export function statusLabel(status: string | null): string {
    if (!status) return t('TSXMD_NO_VALUE')
    const key = STATUS_KEYS[status]
    return key ? t(key) : status
}

export function roleLabel(role: string): string {
    const key = ROLE_KEYS[role]
    return key ? t(key) : role
}

export function unitLabel(unit: string): string {
    const key = UNIT_KEYS[unit]
    return key ? t(key) : unit
}

export function dataStatusLabel(status: string | null): string {
    switch (status) {
        case 'real':
            return t('TSXMD_DATA_REAL')
        case 'fixture':
            return t('TSXMD_DATA_FIXTURE')
        case 'partial':
            return t('TSXMD_DATA_PARTIAL')
        case 'empty':
            return t('TSXMD_DATA_EMPTY')
        default:
            return t('TSXMD_NO_VALUE')
    }
}

export function provenanceStatusLabel(status: string | null): string {
    switch (status) {
        case 'verified':
            return t('TSXMD_PROV_VERIFIED')
        case 'partial':
            return t('TSXMD_PROV_PARTIAL')
        case 'none':
            return t('TSXMD_PROV_NONE')
        default:
            return t('TSXMD_NO_VALUE')
    }
}

export function consistencyLabel(status: string): string {
    switch (status) {
        case 'PASS':
            return t('TSXMD_CHECK_PASS')
        case 'FAIL':
            return t('TSXMD_CHECK_FAIL')
        default:
            return t('TSXMD_CHECK_SKIPPED')
    }
}

/** Định dạng giá trị theo `unit` + `scale` (thang đo do Domain quyết định). */
export function fmtMetricValue(value: number | null, unit: string, scale: number): string {
    if (value === null || value === undefined || !Number.isFinite(value)) {
        return t('TSXMD_NO_VALUE')
    }
    const scaled = value * scale
    switch (unit) {
        case 'percent':
            return `${scaled.toFixed(2)}%`
        case 'ratio':
            // ⚠ `ratio` **không** đồng nghĩa "hệ số lần":
            //   - `ratio` + `scale = 100` ⇒ phân số hiển thị thành **phần trăm** (ROE · biên LN ròng)
            //   - `ratio` + `scale = 1`   ⇒ **hệ số lần** (vòng quay tài sản · đòn bẩy tài chính)
            return scale !== 1 ? `${scaled.toFixed(2)}%` : `${scaled.toFixed(2)}×`
        case 'money':
            return fmtMoney(scaled)
        case 'score':
            return scaled.toFixed(2)
        default:
            return String(scaled)
    }
}

export function fmtMoney(n: number): string {
    const abs = Math.abs(n)
    if (abs >= 1e9) return `${(n / 1e9).toFixed(2)} tỷ`
    if (abs >= 1e6) return `${(n / 1e6).toFixed(1)} tr`
    return new Intl.NumberFormat('vi-VN').format(n)
}

/** Δ% — `null` khi mẫu số bằng 0 hoặc thiếu dữ liệu (không trả 0). */
export function fmtDeltaPct(deltaPct: number | null): string {
    if (deltaPct === null || deltaPct === undefined || !Number.isFinite(deltaPct)) {
        return t('TSXMD_NO_VALUE')
    }
    return `${deltaPct >= 0 ? '+' : ''}${deltaPct.toFixed(2)}%`
}

// ═══════════════════════════════════════════════════════════════════════
// Composable — trạng thái + hành động của workspace
// ═══════════════════════════════════════════════════════════════════════

/**
 * State của workspace.
 *
 * - `isOpen` — mở/đóng (màn cha gọi `openDetail` / `closeDetail`).
 * - `mode`   — `metric` (mở thẳng 1 chỉ tiêu) hoặc `picker` (chọn chỉ tiêu trước —
 *   dùng cho màn **không** hiển thị giá trị chỉ tiêu như TSX-001b · TSX-102a).
 */
export function useMetricDetailWorkspace() {
    const isOpen = ref(false)
    const mode = ref<'metric' | 'picker'>('metric')
    const state = ref<TsxDetailState>('INITIAL')
    const error = ref<string | null>(null)
    const detail = ref<MetricDetailDto | null>(null)
    const activeTab = ref<TsxDetailTab>('overview')
    const selectedMetric = ref<string>('')
    const selectedPeriod = ref<string>('')
    const definitions = ref<MetricDefinitionDto[]>([])

    const isLoading = computed(() => state.value === 'LOADING')
    const hasValue = computed(() => detail.value?.value?.value !== null && detail.value?.value?.value !== undefined)

    async function loadDefinitions(): Promise<void> {
        if (definitions.value.length) return
        definitions.value = await getMetricDefinitions().catch(() => [])
    }

    async function load(metricCode: string, periodId?: string): Promise<void> {
        state.value = 'LOADING'
        error.value = null
        selectedMetric.value = metricCode
        if (periodId) selectedPeriod.value = periodId
        // Registry chỉ tiêu: cần cả ở chế độ `metric` để biết dòng đầu vào nào
        // là chỉ tiêu có workspace (không tạo nút bấm giả cho dòng không hỗ trợ).
        void loadDefinitions()
        try {
            detail.value = await getMetricDetail({
                metricCode,
                periodId: selectedPeriod.value || undefined,
            })
            selectedPeriod.value = detail.value.periodId
            state.value = 'LOADED'
        } catch {
            detail.value = null
            error.value = t('TSXMD_ERROR')
            state.value = 'ERROR'
        }
    }

    /** Mở workspace cho 1 chỉ tiêu cụ thể. */
    async function openDetail(metricCode: string, periodId?: string): Promise<void> {
        mode.value = 'metric'
        isOpen.value = true
        activeTab.value = 'overview'
        selectedPeriod.value = periodId ?? ''
        await load(metricCode, periodId)
    }

    /** Mở workspace ở chế độ **chọn chỉ tiêu** (màn không có giá trị chỉ tiêu). */
    async function openPicker(periodId?: string): Promise<void> {
        mode.value = 'picker'
        isOpen.value = true
        activeTab.value = 'overview'
        selectedPeriod.value = periodId ?? ''
        detail.value = null
        state.value = 'LOADED'
        await loadDefinitions()
    }

    function closeDetail(): void {
        isOpen.value = false
        detail.value = null
        state.value = 'INITIAL'
        error.value = null
    }

    async function pickMetric(metricCode: string): Promise<void> {
        mode.value = 'metric'
        await load(metricCode, selectedPeriod.value || undefined)
    }

    async function changePeriod(periodId: string): Promise<void> {
        selectedPeriod.value = periodId
        if (selectedMetric.value) await load(selectedMetric.value, periodId)
    }

    async function retry(): Promise<void> {
        if (selectedMetric.value) await load(selectedMetric.value, selectedPeriod.value || undefined)
    }

    return {
        isOpen,
        mode,
        state,
        error,
        detail,
        activeTab,
        selectedMetric,
        selectedPeriod,
        definitions,
        isLoading,
        hasValue,
        loadDefinitions,
        load,
        openDetail,
        openPicker,
        closeDetail,
        pickMetric,
        changePeriod,
        retry,
    }
}
