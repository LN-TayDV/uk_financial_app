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
        'TSX102A_1': 'Hủy',
        'TSX102A_10': 'Không lưu được period spine.',
        'TSX102A_11': 'Kỳ so sánh mặc định không hợp lệ.',
        'TSX102A_12': 'Kỳ so sánh mặc định',
        'TSX102A_13': 'Đơn vị thời gian gốc',
        'TSX102A_14': 'Tháng',
        'TSX102A_15': 'Quý',
        'TSX102A_16': 'Năm',
        'TSX102A_17': 'Đang tải period spine…',
        'TSX102A_18': 'Dữ liệu mô phỏng theo contract backend (fixture).',
        'TSX102A_19': '—',
        'TSX102A_2': 'Lưu',
        'TSX102A_20': 'Màn này chỉ ghi 2 trường: đơn vị thời gian gốc và kỳ so sánh mặc định. Kỳ hiện hành do SYS-105 quản lý nên không sửa được ở đây.',
        'TSX102A_21': 'Hai màn dùng chung một tài nguyên — khi lưu, chỉ 2 trường của TSX-102 được ghi, các trường của SYS-105 được giữ nguyên.',
        'TSX102A_22': 'Thử lại',
        'TSX102A_23': 'Đã lưu đơn vị thời gian gốc và kỳ so sánh',
        'TSX102A_24': 'Các kỳ hiện có',
        'TSX102A_25': 'Kỳ hiện hành (thuộc SYS-105)',
        'TSX102A_26': 'Đơn vị thời gian & kỳ so sánh',
        'TSX102A_27': 'Phạm vi sở hữu dữ liệu',
        'TSX102A_28': 'Không so sánh',
        'TSX102A_29': 'Quý so quý trước (QoQ)',
        'TSX102A_3': 'Chứng thực',
        'TSX102A_30': 'Cùng kỳ năm trước (YoY)',
        'TSX102A_31': 'Danh sách kỳ của period spine khác danh sách kỳ có dữ liệu chỉ tiêu — màn phân tích dùng hợp nhất hai nguồn.',
        'TSX102A_32': 'Định nghĩa đơn vị thời gian gốc và kỳ so sánh mặc định cho nhóm phân tích',
        'TSX102A_33': 'Period spine & horizon',
        'TSX102A_4': 'Kỳ',
        'TSX102A_5': 'Mức sẵn sàng',
        'TSX102A_6': 'Màn định nghĩa spine kỳ không hiển thị giá trị chỉ tiêu — chọn một chỉ tiêu để mở workspace chi tiết.',
        'TSX102A_7': 'Chi tiết chỉ tiêu',
        'TSX102A_8': 'Không tải được period spine',
        'TSX102A_9': 'Đơn vị thời gian gốc không hợp lệ.'
    },
    en: {
        'TSX102A_1': 'Cancel',
        'TSX102A_10': 'Could not save the period spine.',
        'TSX102A_11': 'Invalid default comparison span.',
        'TSX102A_12': 'Default comparison span',
        'TSX102A_13': 'Base time grain',
        'TSX102A_14': 'Month',
        'TSX102A_15': 'Quarter',
        'TSX102A_16': 'Year',
        'TSX102A_17': 'Loading the period spine…',
        'TSX102A_18': 'Simulated data following the backend contract (fixture).',
        'TSX102A_19': '—',
        'TSX102A_2': 'Save',
        'TSX102A_20': 'This screen writes only two fields: the base time grain and the default comparison span. The current period is managed by SYS-105 and cannot be edited here.',
        'TSX102A_21': 'Both screens share one resource — on save only the two TSX-102 fields are written and the SYS-105 fields are left untouched.',
        'TSX102A_22': 'Retry',
        'TSX102A_23': 'Base time grain and comparison span saved',
        'TSX102A_24': 'Available periods',
        'TSX102A_25': 'Current period (owned by SYS-105)',
        'TSX102A_26': 'Time grain & comparison span',
        'TSX102A_27': 'Data ownership scope',
        'TSX102A_28': 'No comparison',
        'TSX102A_29': 'Quarter over quarter (QoQ)',
        'TSX102A_3': 'Certification',
        'TSX102A_30': 'Same period last year (YoY)',
        'TSX102A_31': 'The period spine list differs from the list of periods holding metric data — the analysis screens merge both sources.',
        'TSX102A_32': 'Define the base time grain and the default comparison span for the analysis group',
        'TSX102A_33': 'Period spine & horizon',
        'TSX102A_4': 'Period',
        'TSX102A_5': 'Readiness',
        'TSX102A_6': 'The period-spine screen shows no metric value — pick a metric to open the detail workspace.',
        'TSX102A_7': 'Metric detail',
        'TSX102A_8': 'Could not load the period spine',
        'TSX102A_9': 'Invalid base time grain.'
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
