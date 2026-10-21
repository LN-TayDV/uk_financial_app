import {currentLang} from '@/composables/useLanguage'

/**
 * TSX001B ViewModel — Quy đổi đa tiền tệ (Multi-currency conversion)
 *
 * Capability: T6 — tỷ giá & quy đổi.
 * Contract:   `GET /api/v1/cf/fx-policy` → `uk.core/fixtures/api_registry/cf-fx-policy.json`
 *             (`fxMidRate` — 1 cặp USD/VND, `asOf`, `quality`; `policyBaseline`; `live`)
 * Parent:     TSX-001a (màn con — có nút quay lại).
 *
 * ⚠ DOMAIN_GAP-TSX-03 — backend **chỉ có 1 cặp** `USD/VND` và **1 tỷ giá mid** tại 1 ngày.
 *   Không có bảng tỷ giá, không có cặp khác, không có lịch sử.
 *   → Màn này CHỈ hỗ trợ quy đổi VND → USD theo `fxMidRate` (BR-TSX-013).
 *   → Trước reset màn này **bịa** 5 cặp + bid/ask/spread bằng `Math.random()` — đã xoá hoàn toàn.
 *
 * Bằng chứng: `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §3 (T6), §5 (BR-TSX-013, 014), §8 (GAP-03)
 * Thiết kế:   `.claude/screens/TSX/TSX_SCREEN_SYSTEM_DESIGN.md` §7.2
 */

import {computed, ref} from 'vue'
import {getFxPolicy, isTsxApiMock} from '@/services/tsxApi'
import type {FxPolicy} from '@/services/tsxFixtures'
import {openMetricPicker as openMetricPickerState} from '@/views/tsx/tsxMetricDetailState'

// ============ Types ============

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR'

export interface FieldError {
    field: string
    message: string
}

export interface FxReferenceRow {
    pair: string
    mid: number
    asOf: string
    quality: string
    source: string
}

// ============ i18n ============

export const i18n = {
    vi: {
        TSX001B_TITLE: 'Quy đổi đa tiền tệ',
        TSX001B_SUBTITLE: 'Quy đổi VND sang USD theo tỷ giá trung tâm do NHNN công bố',
        TSX001B_BACK: 'Quay lại Workspace đa kỳ',
        TSX001B_LOADING: 'Đang tải tỷ giá…',
        TSX001B_ERROR: 'Không tải được chính sách tỷ giá',
        TSX001B_RETRY: 'Thử lại',
        TSX001B_SECTION_FORM: 'Thông tin quy đổi',
        TSX001B_SECTION_RESULT: 'Kết quả quy đổi',
        TSX001B_SECTION_REFERENCE: 'Tỷ giá tham chiếu',
        TSX001B_FIELD_AMOUNT: 'Số tiền VND',
        TSX001B_FIELD_PAIR: 'Cặp tiền tệ',
        TSX001B_FIELD_APPLY_DATE: 'Ngày áp dụng',
        TSX001B_RESULT_AMOUNT_VND: 'Số tiền VND',
        TSX001B_RESULT_AMOUNT_USD: 'Quy đổi được (USD)',
        TSX001B_RESULT_RATE: 'Tỷ giá áp dụng',
        TSX001B_RESULT_ASOF: 'Ngày của tỷ giá',
        TSX001B_TABLE_PAIR: 'Cặp tiền tệ',
        TSX001B_TABLE_MID: 'Tỷ giá trung tâm',
        TSX001B_TABLE_ASOF: 'Hiệu lực từ',
        TSX001B_TABLE_QUALITY: 'Chất lượng nguồn',
        TSX001B_TABLE_SOURCE: 'Nguồn',
        TSX001B_WARN_STALE: 'Tỷ giá có thể chưa cập nhật cho ngày đã chọn.',
        TSX001B_WARN_ONLY_PAIR: 'Hiện backend chỉ công bố 1 cặp USD/VND — các cặp khác chưa được hỗ trợ.',
        TSX001B_WARN_NO_SERIES: 'Chưa có bảng tỷ giá theo ngày trên backend, nên màn này chỉ dùng 1 tỷ giá tại thời điểm gần nhất.',
        TSX001B_ACTION_APPLY: 'Đặt tỷ giá vào workspace',
        TSX001B_ACTION_DISABLED: 'Chưa hỗ trợ đặt tỷ giá — backend chưa có endpoint ghi tỷ giá theo ngày.',
        TSX001B_ERROR_AMOUNT_REQUIRED: 'Nhập số tiền cần quy đổi.',
        TSX001B_ERROR_AMOUNT_POSITIVE: 'Số tiền phải lớn hơn 0.',
        TSX001B_ERROR_DATE_REQUIRED: 'Chọn ngày áp dụng.',
        TSX001B_ERROR_DATE_FORMAT: 'Ngày áp dụng phải có dạng YYYY-MM-DD.',
        TSX001B_NO_VALUE: '—',
        TSX001B_MOCK_NOTICE: 'Dữ liệu mô phỏng theo contract backend (fixture).',
        TSX001B_DETAIL_OPEN: 'Chi tiết chỉ tiêu',
        TSX001B_DETAIL_HINT: 'Màn này không hiển thị giá trị chỉ tiêu — chọn một chỉ tiêu để mở workspace chi tiết.',
    },
    en: {
        TSX001B_TITLE: 'Multi-currency conversion',
        TSX001B_SUBTITLE: 'Convert VND to USD using the central rate published by the SBV',
        TSX001B_BACK: 'Back to multi-period workspace',
        TSX001B_LOADING: 'Loading FX policy…',
        TSX001B_ERROR: 'Could not load the FX policy',
        TSX001B_RETRY: 'Retry',
        TSX001B_SECTION_FORM: 'Conversion details',
        TSX001B_SECTION_RESULT: 'Conversion result',
        TSX001B_SECTION_REFERENCE: 'Reference rate',
        TSX001B_FIELD_AMOUNT: 'Amount in VND',
        TSX001B_FIELD_PAIR: 'Currency pair',
        TSX001B_FIELD_APPLY_DATE: 'Effective date',
        TSX001B_RESULT_AMOUNT_VND: 'Amount in VND',
        TSX001B_RESULT_AMOUNT_USD: 'Converted amount (USD)',
        TSX001B_RESULT_RATE: 'Applied rate',
        TSX001B_RESULT_ASOF: 'Rate date',
        TSX001B_TABLE_PAIR: 'Currency pair',
        TSX001B_TABLE_MID: 'Mid rate',
        TSX001B_TABLE_ASOF: 'Effective from',
        TSX001B_TABLE_QUALITY: 'Source quality',
        TSX001B_TABLE_SOURCE: 'Source',
        TSX001B_WARN_STALE: 'The rate may not be up to date for the selected date.',
        TSX001B_WARN_ONLY_PAIR: 'The backend publishes only the USD/VND pair — other pairs are not supported yet.',
        TSX001B_WARN_NO_SERIES: 'The backend has no dated FX series, so this screen uses a single most recent rate.',
        TSX001B_ACTION_APPLY: 'Apply rate to workspace',
        TSX001B_ACTION_DISABLED: 'Applying a rate is not supported — the backend has no endpoint to write dated rates.',
        TSX001B_ERROR_AMOUNT_REQUIRED: 'Enter the amount to convert.',
        TSX001B_ERROR_AMOUNT_POSITIVE: 'The amount must be greater than 0.',
        TSX001B_ERROR_DATE_REQUIRED: 'Pick an effective date.',
        TSX001B_ERROR_DATE_FORMAT: 'The effective date must use the YYYY-MM-DD format.',
        TSX001B_NO_VALUE: '—',
        TSX001B_MOCK_NOTICE: 'Simulated data following the backend contract (fixture).',
        TSX001B_DETAIL_OPEN: 'Metric detail',
        TSX001B_DETAIL_HINT: 'This screen shows no metric value — pick a metric to open the detail workspace.',
    },
} as const

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

// ============ State ============

export const screenState = ref<ScreenState>('INITIAL')
export const loadError = ref<string | null>(null)
export const policy = ref<FxPolicy | null>(null)

export const amountVnd = ref<number | null>(null)
export const targetPair = ref('VND/USD')
export const applyDate = ref('')
export const fieldErrors = ref<FieldError[]>([])

/** Cặp tiền tệ backend thực sự công bố. */
export const SUPPORTED_PAIRS = ['VND/USD'] as const

// ============ Computed ============

export const isLoading = computed((): boolean => screenState.value === 'LOADING')
export const isError = computed((): boolean => screenState.value === 'ERROR')

/** Chạy bằng fixture (mock) hay API thật — dùng để hiện notice nguồn dữ liệu. */
export const isMock = computed((): boolean => isTsxApiMock())

export const getStateLabel = computed((): string => {
    if (screenState.value === 'LOADING') return t('TSX001B_LOADING')
    if (screenState.value === 'ERROR') return loadError.value || t('TSX001B_ERROR')
    return ''
})

export const midRate = computed<number | null>(() => policy.value?.fxMidRate.value ?? null)

export const referenceRows = computed<FxReferenceRow[]>(() => {
    const rate = policy.value?.fxMidRate
    if (!rate) return []
    return [
        {
            pair: rate.pair,
            mid: rate.value,
            asOf: rate.asOf,
            quality: rate.quality,
            source: rate.source,
        },
    ]
})

/** BR-TSX-013 — chỉ VND → USD được hỗ trợ. */
export const isPairSupported = computed<boolean>(() =>
    (SUPPORTED_PAIRS as readonly string[]).includes(targetPair.value),
)

/** BR-TSX-014 — ngày áp dụng sau `fxMidRate.asOf` → tỷ giá có thể chưa cập nhật. */
export const isRateStale = computed<boolean>(() => {
    const asOf = policy.value?.fxMidRate.asOf
    if (!asOf || !applyDate.value) return false
    return applyDate.value > asOf
})

/** Số USD quy đổi — chỉ tính khi cặp hợp lệ và có tỷ giá. */
export const convertedUsd = computed<number | null>(() => {
    if (!isPairSupported.value) return null
    const rate = midRate.value
    if (!rate || rate <= 0) return null
    if (amountVnd.value === null || !Number.isFinite(amountVnd.value) || amountVnd.value <= 0) return null
    return amountVnd.value / rate
})

/**
 * Nút "Đặt tỷ giá vào workspace" luôn **disabled**.
 * ⚠ DOMAIN_GAP-TSX-03 — backend không có endpoint ghi tỷ giá theo ngày.
 */
export const canApplyRate = computed<boolean>(() => false)

export function errorFor(field: string): string | undefined {
    return fieldErrors.value.find(e => e.field === field)?.message
}

// ============ Formatting ============

export function fmtMoney(n: number | null, currency: 'VND' | 'USD'): string {
    if (n === null || !Number.isFinite(n)) return t('TSX001B_NO_VALUE')
    if (currency === 'USD') {
        return new Intl.NumberFormat('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2}).format(n)
    }
    return new Intl.NumberFormat('vi-VN').format(Math.round(n))
}

export function fmtRate(value: number | null): string {
    if (value === null || !Number.isFinite(value)) return t('TSX001B_NO_VALUE')
    return new Intl.NumberFormat('vi-VN', {minimumFractionDigits: 0, maximumFractionDigits: 2}).format(value)
}

// ============ Validation ============

export function validateForm(): FieldError[] {
    const errors: FieldError[] = []

    if (amountVnd.value === null || !Number.isFinite(amountVnd.value)) {
        errors.push({field: 'amount', message: t('TSX001B_ERROR_AMOUNT_REQUIRED')})
    } else if (amountVnd.value <= 0) {
        errors.push({field: 'amount', message: t('TSX001B_ERROR_AMOUNT_POSITIVE')})
    }

    if (!applyDate.value) {
        errors.push({field: 'applyDate', message: t('TSX001B_ERROR_DATE_REQUIRED')})
    } else if (!/^\d{4}-\d{2}-\d{2}$/.test(applyDate.value)) {
        errors.push({field: 'applyDate', message: t('TSX001B_ERROR_DATE_FORMAT')})
    }

    return errors
}

// ============ Actions ============

export async function loadData(): Promise<void> {
    screenState.value = 'LOADING'
    loadError.value = null

    try {
        const res = await getFxPolicy()
        policy.value = res
        applyDate.value = res.fxMidRate.asOf
        targetPair.value = 'VND/USD'
        screenState.value = 'LOADED'
    } catch {
        loadError.value = t('TSX001B_ERROR')
        screenState.value = 'ERROR'
    }
}

export function onFieldChange(): void {
    fieldErrors.value = validateForm()
}

export async function onRetry(): Promise<void> {
    await loadData()
}

// ============ Metric Detail Workspace (dùng chung 8 màn TSX) ============

/**
 * Mở workspace ở chế độ **chọn chỉ tiêu**.
 *
 * ⚠ TSX-001b là màn *quy đổi tiền tệ* — không hiển thị giá trị chỉ tiêu nào, nên chỉ mở
 *   được ở chế độ picker (chọn chỉ tiêu trước, rồi mới xem chi tiết).
 */
export function openMetricPicker(): Promise<void> {
    return openMetricPickerState()
}
