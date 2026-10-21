import {currentLang} from '@/composables/useLanguage'

/**
 * TSX102A ViewModel — Period spine & horizon (Period spine & comparison horizon)
 *
 * Capability: T3 — period spine & horizon.
 * Contract:   `GET/PUT /api/v1/sys/period` → `uk.core/fixtures/api_registry/sys-period.json`
 *             (`grain`, `compareSpan`, `availablePeriods`, `periodId`, `periodLabel`)
 *
 * ⚠ DOMAIN_GAP-TSX-02 — `sys/period` là **system of record DÙNG CHUNG** giữa
 *   SYS-105 (chọn kỳ hiện tại) và TSX-102 (grain + compareSpan).
 *   → Màn này **chỉ ghi** `grain` + `compareSpan` (BR-TSX-010).
 *     `periodId` / `periodLabel` là của SYS-105 → hiển thị read-only, không ghi.
 *
 * ⚠ DOMAIN_GAP-TSX-08 — `dataStatus` chỉ có giá trị `has_bctc`; backend chưa phân biệt
 *   READY / INCOMPLETE / STALE → màn này dùng `insight/periods.readiness` làm nguồn trạng thái chính.
 *
 * Bằng chứng: `.claude/screens/TSX/TSX_DOMAIN_RESET.md` §3 (T3), §5 (BR-TSX-003, 010, 011), §8 (GAP-02/08/09)
 * Thiết kế:   `.claude/screens/TSX/TSX_SCREEN_SYSTEM_DESIGN.md` §7.8
 */

import {computed, ref} from 'vue'
import {
    getInsightPeriods,
    getPeriodSpine,
    isTsxApiMock,
    updatePeriodSpine,
} from '@/services/tsxApi'
import type {InsightPeriodStatus, PeriodSpine} from '@/services/tsxFixtures'
import {openMetricPicker as openMetricPickerState} from '@/views/tsx/tsxMetricDetailState'

// ============ Types ============

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'DIRTY' | 'SAVING' | 'SAVED' | 'ERROR'

export type Grain = 'M' | 'Q' | 'Y'
export type CompareSpan = 'qoq' | 'yoy' | 'none'

export interface FieldError {
    field: string
    message: string
}

export interface SpinePeriodRow {
    periodId: string
    readiness: string
    certStatus: string
}

// ============ i18n ============

export const i18n = {
    vi: {
        TSX102_TITLE: 'Period spine & horizon',
        TSX102_SUBTITLE: 'Định nghĩa đơn vị thời gian gốc và kỳ so sánh mặc định cho nhóm phân tích',
        TSX102_LOADING: 'Đang tải period spine…',
        TSX102_ERROR: 'Không tải được period spine',
        TSX102_RETRY: 'Thử lại',
        TSX102_SECTION_HORIZON: 'Đơn vị thời gian & kỳ so sánh',
        TSX102_SECTION_CURRENT: 'Kỳ hiện hành (thuộc SYS-105)',
        TSX102_SECTION_AVAILABLE: 'Các kỳ hiện có',
        TSX102_SECTION_OWNERSHIP: 'Phạm vi sở hữu dữ liệu',
        TSX102_FIELD_GRAIN: 'Đơn vị thời gian gốc',
        TSX102_FIELD_COMPARE_SPAN: 'Kỳ so sánh mặc định',
        TSX102_GRAIN_M: 'Tháng',
        TSX102_GRAIN_Q: 'Quý',
        TSX102_GRAIN_Y: 'Năm',
        TSX102_SPAN_QOQ: 'Quý so quý trước (QoQ)',
        TSX102_SPAN_YOY: 'Cùng kỳ năm trước (YoY)',
        TSX102_SPAN_NONE: 'Không so sánh',
        TSX102_COL_PERIOD: 'Kỳ',
        TSX102_COL_READINESS: 'Mức sẵn sàng',
        TSX102_COL_CERT: 'Chứng thực',
        TSX102_OWNERSHIP_NOTE: 'Màn này chỉ ghi 2 trường: đơn vị thời gian gốc và kỳ so sánh mặc định. Kỳ hiện hành do SYS-105 quản lý nên không sửa được ở đây.',
        TSX102_OWNERSHIP_WARN: 'Hai màn dùng chung một tài nguyên — khi lưu, chỉ 2 trường của TSX-102 được ghi, các trường của SYS-105 được giữ nguyên.',
        TSX102_SPINE_MISMATCH: 'Danh sách kỳ của period spine khác danh sách kỳ có dữ liệu chỉ tiêu — màn phân tích dùng hợp nhất hai nguồn.',
        TSX102_ACTION_SAVE: 'Lưu',
        TSX102_ACTION_CANCEL: 'Hủy',
        TSX102_SAVED: 'Đã lưu đơn vị thời gian gốc và kỳ so sánh',
        TSX102_ERROR_GRAIN: 'Đơn vị thời gian gốc không hợp lệ.',
        TSX102_ERROR_SPAN: 'Kỳ so sánh mặc định không hợp lệ.',
        TSX102_ERROR_SAVE: 'Không lưu được period spine.',
        TSX102_MOCK_NOTICE: 'Dữ liệu mô phỏng theo contract backend (fixture).',
        TSX102_DETAIL_OPEN: 'Chi tiết chỉ tiêu',
        TSX102_DETAIL_HINT: 'Màn định nghĩa spine kỳ không hiển thị giá trị chỉ tiêu — chọn một chỉ tiêu để mở workspace chi tiết.',
        TSX102_NO_VALUE: '—',
    },
    en: {
        TSX102_TITLE: 'Period spine & horizon',
        TSX102_SUBTITLE: 'Define the base time grain and the default comparison span for the analysis group',
        TSX102_LOADING: 'Loading the period spine…',
        TSX102_ERROR: 'Could not load the period spine',
        TSX102_RETRY: 'Retry',
        TSX102_SECTION_HORIZON: 'Time grain & comparison span',
        TSX102_SECTION_CURRENT: 'Current period (owned by SYS-105)',
        TSX102_SECTION_AVAILABLE: 'Available periods',
        TSX102_SECTION_OWNERSHIP: 'Data ownership scope',
        TSX102_FIELD_GRAIN: 'Base time grain',
        TSX102_FIELD_COMPARE_SPAN: 'Default comparison span',
        TSX102_GRAIN_M: 'Month',
        TSX102_GRAIN_Q: 'Quarter',
        TSX102_GRAIN_Y: 'Year',
        TSX102_SPAN_QOQ: 'Quarter over quarter (QoQ)',
        TSX102_SPAN_YOY: 'Same period last year (YoY)',
        TSX102_SPAN_NONE: 'No comparison',
        TSX102_COL_PERIOD: 'Period',
        TSX102_COL_READINESS: 'Readiness',
        TSX102_COL_CERT: 'Certification',
        TSX102_OWNERSHIP_NOTE: 'This screen writes only two fields: the base time grain and the default comparison span. The current period is managed by SYS-105 and cannot be edited here.',
        TSX102_OWNERSHIP_WARN: 'Both screens share one resource — on save only the two TSX-102 fields are written and the SYS-105 fields are left untouched.',
        TSX102_SPINE_MISMATCH: 'The period spine list differs from the list of periods holding metric data — the analysis screens merge both sources.',
        TSX102_ACTION_SAVE: 'Save',
        TSX102_ACTION_CANCEL: 'Cancel',
        TSX102_SAVED: 'Base time grain and comparison span saved',
        TSX102_ERROR_GRAIN: 'Invalid base time grain.',
        TSX102_ERROR_SPAN: 'Invalid default comparison span.',
        TSX102_ERROR_SAVE: 'Could not save the period spine.',
        TSX102_MOCK_NOTICE: 'Simulated data following the backend contract (fixture).',
        TSX102_DETAIL_OPEN: 'Metric detail',
        TSX102_DETAIL_HINT: 'The period-spine screen shows no metric value — pick a metric to open the detail workspace.',
        TSX102_NO_VALUE: '—',
    },
} as const

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

// ============ State ============

export const GRAINS: Grain[] = ['M', 'Q', 'Y']
export const COMPARE_SPANS: CompareSpan[] = ['qoq', 'yoy', 'none']

export const screenState = ref<ScreenState>('INITIAL')

/** GAP-TSX-06 — nhãn "dữ liệu mô phỏng" chỉ hiện khi API đang chạy ở chế độ mock. */
export const isMock = computed((): boolean => isTsxApiMock())
export const loadError = ref<string | null>(null)
export const saveError = ref<string | null>(null)
export const fieldErrors = ref<FieldError[]>([])

export const spine = ref<PeriodSpine | null>(null)
export const periods = ref<InsightPeriodStatus[]>([])

export const grain = ref<Grain>('Q')
export const compareSpan = ref<CompareSpan>('qoq')

// ============ Computed ============

export const isLoading = computed((): boolean => screenState.value === 'LOADING')
export const isSaving = computed((): boolean => screenState.value === 'SAVING')
export const isError = computed((): boolean => screenState.value === 'ERROR')
export const isSaved = computed((): boolean => screenState.value === 'SAVED')
export const hasChanges = computed<boolean>(() => screenState.value === 'DIRTY')

export const getStateLabel = computed((): string => {
    if (screenState.value === 'LOADING') return t('TSX102_LOADING')
    if (screenState.value === 'ERROR') return loadError.value || saveError.value || t('TSX102_ERROR')
    if (screenState.value === 'SAVED') return t('TSX102_SAVED')
    return ''
})

export const canSave = computed<boolean>(() => {
    if (isSaving.value) return false
    if (!hasChanges.value) return false
    return validateForm().length === 0
})

/** Các kỳ có dữ liệu chỉ tiêu — dùng để chỉ ra sai lệch với spine. */
export const insightPeriodIds = computed<string[]>(() => periods.value.map(p => p.periodId))

export const spinePeriodIds = computed<string[]>(() => spine.value?.availablePeriods ?? [])

/** DOMAIN_GAP-TSX-09 — 2 danh sách kỳ lệch nhau. */
export const hasPeriodListMismatch = computed<boolean>(() => {
    const spineSet = new Set(spinePeriodIds.value)
    const insightSet = new Set(insightPeriodIds.value)
    if (spineSet.size === 0 || insightSet.size === 0) return false
    for (const id of insightSet) if (!spineSet.has(id)) return true
    for (const id of spineSet) if (!insightSet.has(id)) return true
    return false
})

export const spinePeriodRows = computed<SpinePeriodRow[]>(() =>
    periods.value.map(p => ({
        periodId: p.periodId,
        readiness: p.readiness,
        certStatus: p.certStatus,
    })),
)

export function errorFor(field: string): string | undefined {
    return fieldErrors.value.find(e => e.field === field)?.message
}

// ============ Validation ============

export function validateForm(): FieldError[] {
    const errors: FieldError[] = []
    if (!GRAINS.includes(grain.value)) {
        errors.push({field: 'grain', message: t('TSX102_ERROR_GRAIN')})
    }
    if (!COMPARE_SPANS.includes(compareSpan.value)) {
        errors.push({field: 'compareSpan', message: t('TSX102_ERROR_SPAN')})
    }
    return errors
}

// ============ Actions ============

export async function loadData(): Promise<void> {
    screenState.value = 'LOADING'
    loadError.value = null
    saveError.value = null

    try {
        const [spineRes, periodRes] = await Promise.all([getPeriodSpine(), getInsightPeriods()])
        spine.value = spineRes
        periods.value = periodRes
        grain.value = (GRAINS.includes(spineRes.grain as Grain) ? spineRes.grain : 'Q') as Grain
        compareSpan.value = (
            COMPARE_SPANS.includes(spineRes.compareSpan as CompareSpan) ? spineRes.compareSpan : 'qoq'
        ) as CompareSpan
        screenState.value = 'LOADED'
    } catch {
        loadError.value = t('TSX102_ERROR')
        screenState.value = 'ERROR'
    }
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
        // ⚠ BR-TSX-010 — chỉ ghi 2 field của TSX-102, KHÔNG ghi field của SYS-105.
        const res = await updatePeriodSpine({grain: grain.value, compareSpan: compareSpan.value})
        spine.value = {...(spine.value ?? res), ...res}
        screenState.value = 'SAVED'
        return true
    } catch {
        saveError.value = t('TSX102_ERROR_SAVE')
        screenState.value = 'ERROR'
        return false
    }
}

export function onCancel(): void {
    if (spine.value) {
        grain.value = (GRAINS.includes(spine.value.grain as Grain) ? spine.value.grain : 'Q') as Grain
        compareSpan.value = (
            COMPARE_SPANS.includes(spine.value.compareSpan as CompareSpan) ? spine.value.compareSpan : 'qoq'
        ) as CompareSpan
    }
    fieldErrors.value = []
    screenState.value = 'LOADED'
}

export async function onRetry(): Promise<void> {
    await loadData()
}

// ============ Metric Detail Workspace (dùng chung 8 màn TSX) ============

/**
 * Mở workspace ở chế độ **chọn chỉ tiêu** tại kỳ hiện tại của spine.
 *
 * ⚠ TSX-102a là màn *period spine & horizon* — không hiển thị giá trị chỉ tiêu nào ⇒ chỉ mở
 *   được ở chế độ picker (chọn chỉ tiêu trước, rồi mới xem chi tiết).
 */
export function openMetricPicker(): Promise<void> {
    return openMetricPickerState(spine.value?.periodId)
}
