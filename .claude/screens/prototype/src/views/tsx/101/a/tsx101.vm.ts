import {currentLang} from '@/composables/useLanguage'

/**
 * TSX101A ViewModel — Metric yêu thích & dải kỳ mặc định (Favourite metrics & default range)
 *
 * Capability: T1 (catalog chỉ tiêu) · T3 (period spine) · T5 (saved view — **client-side**)
 * Contract:   `POST /api/v1/formulas/catalog` · `GET /api/v1/sys/period`
 *
 * ⚠ DOMAIN_GAP-TSX-01 — **KHÔNG có** endpoint saved view.
 *   `SET-TS-01` chỉ tồn tại trong SPEC cũ (`PUT /settings/ts/views` — không hề tồn tại ở backend).
 *   → Màn này lưu **user preference trên máy** (`localStorage`), khoá `finora.tsx.views`,
 *     và **ghi rõ** trên UI rằng dữ liệu chỉ nằm trên máy này.
 *
 * Bằng chứng: `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §3 (T1/T5), §5 (BR-TSX-001, 002, 003, 012), §8 (GAP-01)
 * Thiết kế:   `.claude/screens/TSX/TSX_SCREEN_SYSTEM_DESIGN.md` §7.7
 */

import {computed, ref} from 'vue'
import {
    comparePeriodIds,
    getMetricCatalog,
    getMetricDefinitions,
    getPeriodSpine,
    isTsxApiMock,
} from '@/services/tsxApi'
import type {MetricDef, MetricCatalog, PeriodSpine} from '@/services/tsxFixtures'
import {openMetricDetail} from '@/views/tsx/tsxMetricDetailState'

// ============ Types ============

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'DIRTY' | 'SAVING' | 'SAVED' | 'ERROR'

export interface FieldError {
    field: string
    message: string
}

export interface SavedView {
    /** Mã metric được chọn (VD: "#30"). */
    metricCodes: string[]
    from: string
    to: string
    /** ISO — thời điểm lưu trên máy. */
    savedAt: string
}

// ============ i18n ============

export const i18n = {
    vi: {
        TSX101_TITLE: 'Metric yêu thích & dải kỳ mặc định',
        TSX101_SUBTITLE: 'Chọn chỉ tiêu và khoảng kỳ mặc định cho Workspace đa kỳ',
        TSX101_LOADING: 'Đang tải catalog chỉ tiêu…',
        TSX101_ERROR: 'Không tải được catalog chỉ tiêu',
        TSX101_RETRY: 'Thử lại',
        TSX101_SECTION_METRICS: 'Chỉ tiêu khả dụng',
        TSX101_SECTION_RANGE: 'Dải kỳ mặc định',
        TSX101_SECTION_STORAGE: 'Nơi lưu',
        TSX101_FIELD_FROM: 'Từ kỳ',
        TSX101_FIELD_TO: 'Đến kỳ',
        TSX101_COL_CODE: 'Mã',
        TSX101_COL_NAME: 'Tên chỉ tiêu',
        TSX101_COL_GROUP: 'Nhóm',
        TSX101_COL_PHASE: 'Phase',
        TSX101_COL_STATUS: 'Trạng thái',
        TSX101_STATUS_ACTIVE: 'Đang dùng',
        TSX101_STATUS_FROZEN: 'Đã khoá',
        TSX101_STATUS_DRAFT: 'Bản nháp',
        TSX101_STATUS_REASON_FROZEN: 'Chỉ tiêu đã khoá — không dùng được cho phân tích.',
        TSX101_STATUS_REASON_DRAFT: 'Chỉ tiêu còn bản nháp — chưa dùng được cho phân tích.',
        TSX101_STORAGE_NOTE: 'Lưu trên máy này (không có máy chủ lưu view).',
        TSX101_STORAGE_KEY: 'Khoá lưu trên máy: finora.tsx.views',
        TSX101_COUNT: 'Đã chọn {count}/{max} chỉ tiêu',
        TSX101_ACTION_SAVE: 'Lưu',
        TSX101_ACTION_CANCEL: 'Hủy',
        TSX101_ACTION_RESET: 'Đặt lại',
        TSX101_SAVED: 'Đã lưu lựa chọn trên máy này',
        TSX101_RESET_DONE: 'Đã đặt lại về mặc định',
        TSX101_ERROR_MAX: 'Chỉ chọn tối đa {max} chỉ tiêu.',
        TSX101_ERROR_EMPTY: 'Chọn ít nhất một chỉ tiêu.',
        TSX101_ERROR_RANGE: 'Dải kỳ không hợp lệ — kỳ bắt đầu phải trước kỳ kết thúc.',
        TSX101_ERROR_FORMAT: 'Dữ liệu lưu trên máy bị lỗi — đã đặt lại về mặc định.',
        TSX101_MOCK_NOTICE: 'Dữ liệu mô phỏng theo contract backend (fixture).',
        TSX101_NO_VALUE: '—',
        TSX101_DETAIL_OPEN: 'Chi tiết chỉ tiêu',
        TSX101_DETAIL_HINT: 'Mở workspace chi tiết của chỉ tiêu này tại kỳ cuối của dải mặc định.',
    },
    en: {
        TSX101_TITLE: 'Favourite metrics & default range',
        TSX101_SUBTITLE: 'Pick the metrics and the default period range for the multi-period workspace',
        TSX101_LOADING: 'Loading the metric catalog…',
        TSX101_ERROR: 'Could not load the metric catalog',
        TSX101_RETRY: 'Retry',
        TSX101_SECTION_METRICS: 'Available metrics',
        TSX101_SECTION_RANGE: 'Default range',
        TSX101_SECTION_STORAGE: 'Where it is stored',
        TSX101_FIELD_FROM: 'From period',
        TSX101_FIELD_TO: 'To period',
        TSX101_COL_CODE: 'Code',
        TSX101_COL_NAME: 'Metric name',
        TSX101_COL_GROUP: 'Group',
        TSX101_COL_PHASE: 'Phase',
        TSX101_COL_STATUS: 'Status',
        TSX101_STATUS_ACTIVE: 'In use',
        TSX101_STATUS_FROZEN: 'Frozen',
        TSX101_STATUS_DRAFT: 'Draft',
        TSX101_STATUS_REASON_FROZEN: 'Frozen metric — not available for analysis.',
        TSX101_STATUS_REASON_DRAFT: 'Draft metric — not available for analysis yet.',
        TSX101_STORAGE_NOTE: 'Stored on this machine (there is no server-side saved view).',
        TSX101_STORAGE_KEY: 'Local storage key: finora.tsx.views',
        TSX101_COUNT: '{count}/{max} metrics selected',
        TSX101_ACTION_SAVE: 'Save',
        TSX101_ACTION_CANCEL: 'Cancel',
        TSX101_ACTION_RESET: 'Reset',
        TSX101_SAVED: 'Selection saved on this machine',
        TSX101_RESET_DONE: 'Reset to defaults',
        TSX101_ERROR_MAX: 'Select at most {max} metrics.',
        TSX101_ERROR_EMPTY: 'Select at least one metric.',
        TSX101_ERROR_RANGE: 'Invalid period range — the start period must come before the end period.',
        TSX101_ERROR_FORMAT: 'The locally stored data was malformed — it has been reset to defaults.',
        TSX101_MOCK_NOTICE: 'Simulated data following the backend contract (fixture).',
        TSX101_NO_VALUE: '—',
        TSX101_DETAIL_OPEN: 'Metric detail',
        TSX101_DETAIL_HINT: 'Open the detail workspace of this metric at the last period of the default range.',
    },
} as const

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

// ============ State ============

export const VIEW_STORAGE_KEY = 'finora.tsx.views'
export const MAX_SELECTED_METRICS = 8

export const screenState = ref<ScreenState>('INITIAL')

/** GAP-TSX-06 — nhãn "dữ liệu mô phỏng" chỉ hiện khi API đang chạy ở chế độ mock. */
export const isMock = computed((): boolean => isTsxApiMock())
export const loadError = ref<string | null>(null)
export const saveError = ref<string | null>(null)
export const fieldErrors = ref<FieldError[]>([])

export const catalog = ref<MetricCatalog | null>(null)
export const spine = ref<PeriodSpine | null>(null)

/**
 * Mã chỉ tiêu **có** workspace chi tiết (registry `GET /insight/metrics`).
 * ⚠ Catalog chỉ tiêu rộng hơn registry workspace (VD: `#1` · `#88` · `#530` chưa có
 *   workspace) ⇒ chỉ mở được cho chỉ tiêu thực sự có trong registry.
 */
export const detailCodes = ref<string[]>([])

export const selectedCodes = ref<string[]>([])
export const fromPeriod = ref('')
export const toPeriod = ref('')
export const toastMessage = ref('')
export const toastType = ref<'success' | 'error'>('success')
export const showToast = ref(false)

// ============ Computed ============

export const isLoading = computed((): boolean => screenState.value === 'LOADING')
export const isSaving = computed((): boolean => screenState.value === 'SAVING')
export const isError = computed((): boolean => screenState.value === 'ERROR')
export const isSaved = computed((): boolean => screenState.value === 'SAVED')
export const hasChanges = computed<boolean>(() => screenState.value === 'DIRTY')

export const getStateLabel = computed((): string => {
    if (screenState.value === 'LOADING') return t('TSX101_LOADING')
    if (screenState.value === 'ERROR') return loadError.value || saveError.value || t('TSX101_ERROR')
    return ''
})

export const metrics = computed<MetricDef[]>(() => catalog.value?.metrics ?? [])

export const availablePeriods = computed<string[]>(() =>
    [...(spine.value?.availablePeriods ?? [])].sort(comparePeriodIds),
)

export const selectedCount = computed<number>(() => selectedCodes.value.length)

export const selectedCountLabel = computed<string>(() =>
    t('TSX101_COUNT').replace('{count}', String(selectedCount.value)).replace('{max}', String(MAX_SELECTED_METRICS)),
)

export const canSave = computed<boolean>(() => {
    if (isSaving.value) return false
    if (selectedCodes.value.length === 0) return false
    if (selectedCodes.value.length > MAX_SELECTED_METRICS) return false
    return validateForm().length === 0
})

export function errorFor(field: string): string | undefined {
    return fieldErrors.value.find(e => e.field === field)?.message
}

export function isMetricSelectable(metric: MetricDef): boolean {
    return metric.status === 'active'
}

export function statusLabel(metric: MetricDef): string {
    if (metric.status === 'active') return t('TSX101_STATUS_ACTIVE')
    if (metric.status === 'frozen') return t('TSX101_STATUS_FROZEN')
    return t('TSX101_STATUS_DRAFT')
}

export function statusReason(metric: MetricDef): string {
    if (metric.status === 'frozen') return t('TSX101_STATUS_REASON_FROZEN')
    if (metric.status === 'draft') return t('TSX101_STATUS_REASON_DRAFT')
    return ''
}

// ============ Validation ============

export function validateForm(): FieldError[] {
    const errors: FieldError[] = []

    if (selectedCodes.value.length === 0) {
        errors.push({field: 'metrics', message: t('TSX101_ERROR_EMPTY')})
    }
    if (selectedCodes.value.length > MAX_SELECTED_METRICS) {
        errors.push({
            field: 'metrics',
            message: t('TSX101_ERROR_MAX').replace('{max}', String(MAX_SELECTED_METRICS)),
        })
    }
    if (
        fromPeriod.value &&
        toPeriod.value &&
        comparePeriodIds(fromPeriod.value, toPeriod.value) > 0
    ) {
        errors.push({field: 'range', message: t('TSX101_ERROR_RANGE')})
    }

    return errors
}

// ============ Storage (client-side — DOMAIN_GAP-TSX-01) ============

export function readSavedView(): SavedView | null {
    try {
        const raw = localStorage.getItem(VIEW_STORAGE_KEY)
        if (!raw) return null
        const parsed = JSON.parse(raw) as SavedView
        if (!parsed || !Array.isArray(parsed.metricCodes)) return null
        return parsed
    } catch {
        return null
    }
}

export function writeSavedView(view: SavedView): void {
    try {
        localStorage.setItem(VIEW_STORAGE_KEY, JSON.stringify(view))
    } catch {
        /* localStorage bị chặn → bỏ qua, không làm hỏng luồng chính */
    }
}

export function clearSavedView(): void {
    try {
        localStorage.removeItem(VIEW_STORAGE_KEY)
    } catch {
        /* bỏ qua */
    }
}

// ============ Actions ============

function showToastMsg(msg: string, type: 'success' | 'error' = 'success'): void {
    toastMessage.value = msg
    toastType.value = type
    showToast.value = true
    setTimeout(() => {
        showToast.value = false
    }, 3000)
}

export async function loadData(): Promise<void> {
    screenState.value = 'LOADING'
    loadError.value = null
    saveError.value = null

    try {
        const [catalogRes, spineRes, definitionsRes] = await Promise.all([
            getMetricCatalog(),
            getPeriodSpine(),
            getMetricDefinitions(),
        ])
        catalog.value = catalogRes
        spine.value = spineRes
        detailCodes.value = definitionsRes.map(d => d.code)

        const available = availablePeriods.value
        const saved = readSavedView()

        if (saved) {
            const valid = saved.metricCodes.filter(code =>
                catalogRes.metrics.some(m => m.code === code && m.status === 'active'),
            )
            selectedCodes.value = valid.length ? valid : []
            fromPeriod.value = saved.from && available.includes(saved.from) ? saved.from : (available[0] ?? '')
            toPeriod.value = saved.to && available.includes(saved.to)
                ? saved.to
                : (available[available.length - 1] ?? '')
        } else {
            selectedCodes.value = catalogRes.metrics
                .filter(m => m.status === 'active')
                .slice(0, 3)
                .map(m => m.code)
            fromPeriod.value = available[0] ?? ''
            toPeriod.value = available[available.length - 1] ?? ''
        }

        screenState.value = 'LOADED'
    } catch {
        loadError.value = t('TSX101_ERROR')
        screenState.value = 'ERROR'
    }
}

export function toggleMetric(code: string): void {
    if (selectedCodes.value.includes(code)) {
        selectedCodes.value = selectedCodes.value.filter(c => c !== code)
    } else {
        if (selectedCodes.value.length >= MAX_SELECTED_METRICS) {
            fieldErrors.value = [
                ...fieldErrors.value.filter(e => e.field !== 'metrics'),
                {
                    field: 'metrics',
                    message: t('TSX101_ERROR_MAX').replace('{max}', String(MAX_SELECTED_METRICS)),
                },
            ]
            return
        }
        selectedCodes.value = [...selectedCodes.value, code]
    }
    onFieldChange()
}

export function onFieldChange(): void {
    fieldErrors.value = validateForm()
    if (screenState.value === 'LOADED' || screenState.value === 'SAVED') {
        screenState.value = 'DIRTY'
    }
}

export async function onSave(): Promise<boolean> {
    fieldErrors.value = validateForm()
    if (fieldErrors.value.length > 0) {
        screenState.value = 'ERROR'
        return false
    }

    screenState.value = 'SAVING'
    saveError.value = null

    try {
        writeSavedView({
            metricCodes: [...selectedCodes.value],
            from: fromPeriod.value,
            to: toPeriod.value,
            savedAt: new Date().toISOString(),
        })
        screenState.value = 'SAVED'
        showToastMsg(t('TSX101_SAVED'), 'success')
        return true
    } catch {
        saveError.value = t('TSX101_ERROR')
        screenState.value = 'ERROR'
        return false
    }
}

export function onCancel(): boolean {
    const saved = readSavedView()
    if (saved) {
        selectedCodes.value = [...saved.metricCodes]
        fromPeriod.value = saved.from
        toPeriod.value = saved.to
    } else {
        const available = availablePeriods.value
        selectedCodes.value = metrics.value.filter(m => m.status === 'active').slice(0, 3).map(m => m.code)
        fromPeriod.value = available[0] ?? ''
        toPeriod.value = available[available.length - 1] ?? ''
    }
    fieldErrors.value = []
    screenState.value = 'LOADED'
    return true
}

export async function onReset(): Promise<void> {
    clearSavedView()
    const available = availablePeriods.value
    selectedCodes.value = metrics.value.filter(m => m.status === 'active').slice(0, 3).map(m => m.code)
    fromPeriod.value = available[0] ?? ''
    toPeriod.value = available[available.length - 1] ?? ''
    fieldErrors.value = []
    screenState.value = 'LOADED'
    showToastMsg(t('TSX101_RESET_DONE'), 'success')
}

export async function onRetry(): Promise<void> {
    await loadData()
}

// ============ Metric Detail Workspace (dùng chung 8 màn TSX) ============

/** Chỉ tiêu có workspace chi tiết hay không. */
export function hasMetricDetail(code: string): boolean {
    return detailCodes.value.includes(code)
}

/**
 * Mở workspace chi tiết cho 1 chỉ tiêu của màn này (tại kỳ cuối của dải mặc định).
 *
 * ⚠ Dùng **chung** state với 7 màn TSX còn lại (`tsxMetricDetailState`) ⇒ cùng một
 *   con số luôn hiển thị giống nhau ở mọi màn (một hợp đồng, một endpoint).
 */
export function openMetricDetailFor(metricCode: string, periodId?: string): Promise<void> {
    return openMetricDetail(metricCode, periodId || toPeriod.value || undefined)
}
