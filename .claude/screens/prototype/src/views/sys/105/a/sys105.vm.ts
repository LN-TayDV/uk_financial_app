import {currentLang} from '@/composables/useLanguage'

/**
 * SYS105 ViewModel — Kỳ phân tích (Current Period)
 *
 * Capability: C4 — `CurrentPeriodSettings` (kỳ phân tích đang chọn; ngữ cảnh toàn cục).
 * Contract:   `GET/PUT /api/v1/sys/period` → `uk.core/fixtures/api_registry/sys-period.json`
 * Spine:      danh sách kỳ khả dụng do backend trả về (`availablePeriods`).
 * Downstream: HOME / CFO-* / FORM-* / CF-* / APAR-* / DATA-* reload theo `GlobalPeriodChanged`.
 *
 * Bằng chứng: `.claude/screens/SYS/SYS_DOMAIN_RESET.md` §3 (C4), §4, §5 (BR-SYS105-01/03/05)
 * Thiết kế:   `.claude/screens/SYS/SCREEN_SYSTEM_DESIGN.md` §4.5, §6
 */

import {computed, reactive, ref} from 'vue'
import {getCurrentPeriod, updateCurrentPeriod} from '@/services/sysApi'

// ============ Types ============

export type ScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'DIRTY'
    | 'SAVING'
    | 'SAVED'
    | 'EMPTY'
    | 'ERROR'

export interface FormErrors {
    periodId?: string
}

/** Trạng thái dữ liệu của kỳ — chuẩn hoá từ `dataStatus` của backend. */
export type DataStatus = 'READY' | 'INCOMPLETE' | 'STALE' | 'UNKNOWN'

// ============ i18n ============

export const i18n = {
    vi: {
        SYS105_TITLE: 'Kỳ phân tích',
        SYS105_SUBTITLE: 'Kỳ đang xem trên toàn bộ báo cáo và dashboard của hệ thống',
        SYS105_LOADING: 'Đang tải…',
        SYS105_ERROR: 'Đã xảy ra lỗi',
        SYS105_SAVE: 'Lưu',
        SYS105_CANCEL: 'Hủy',
        SYS105_SECTION_PERIOD: 'Chọn kỳ phân tích',
        SYS105_COL_PERIOD: 'Kỳ',
        SYS105_COL_ASOF: 'Ngày chốt dữ liệu',
        SYS105_CURRENT_PERIOD: 'Kỳ hiện tại',
        SYS105_STATUS_READY: 'Đã có BCTC',
        SYS105_STATUS_INCOMPLETE: 'Thiếu dữ liệu',
        SYS105_STATUS_STALE: 'Dữ liệu cũ',
        SYS105_STATUS_UNKNOWN: 'Chưa xác định',
        SYS105_SAVED: 'Đã lưu kỳ phân tích',
        SYS105_BROADCAST: 'Các màn hình khác sẽ tải lại dữ liệu theo kỳ mới.',
        SYS105_ERROR_RETRY: 'Không lưu được kỳ phân tích.',
        SYS105_CHANGES_DISCARDED: 'Bạn có thay đổi chưa lưu. Hủy bỏ?',
        SYS105_RETRY: 'Thử lại',
        SYS105_HINT: 'Đổi kỳ ở đây sẽ áp dụng cho toàn bộ màn hình insight của hệ thống.',
        SYS105_VALIDATION_REQUIRED: 'Vui lòng chọn một kỳ phân tích.',
        SYS105_VALIDATION_UNKNOWN: 'Kỳ đã chọn không nằm trong danh sách kỳ khả dụng.',
        SYS105_EMPTY_PERIODS: 'Chưa có kỳ nào được khởi tạo',
        SYS105_EMPTY_PERIODS_HINT: 'Chưa có kỳ phân tích nào trong hệ thống. Hãy import BCTC để tạo kỳ.',
        SYS105_MOCK_NOTICE: 'Dữ liệu mô phỏng theo contract backend (fixture).',
    },
    en: {
        SYS105_TITLE: 'Analysis period',
        SYS105_SUBTITLE: 'The period shown across every report and dashboard in the system',
        SYS105_LOADING: 'Loading…',
        SYS105_ERROR: 'Something went wrong',
        SYS105_SAVE: 'Save',
        SYS105_CANCEL: 'Cancel',
        SYS105_SECTION_PERIOD: 'Select analysis period',
        SYS105_COL_PERIOD: 'Period',
        SYS105_COL_ASOF: 'Data cut-off date',
        SYS105_CURRENT_PERIOD: 'Current period',
        SYS105_STATUS_READY: 'BCTC available',
        SYS105_STATUS_INCOMPLETE: 'Incomplete data',
        SYS105_STATUS_STALE: 'Stale data',
        SYS105_STATUS_UNKNOWN: 'Unknown',
        SYS105_SAVED: 'Analysis period saved',
        SYS105_BROADCAST: 'Other screens will reload data for the new period.',
        SYS105_ERROR_RETRY: 'Could not save the analysis period.',
        SYS105_CHANGES_DISCARDED: 'You have unsaved changes. Discard?',
        SYS105_RETRY: 'Retry',
        SYS105_HINT: 'Changing the period here applies to every insight screen in the system.',
        SYS105_VALIDATION_REQUIRED: 'Please select an analysis period.',
        SYS105_VALIDATION_UNKNOWN: 'The selected period is not in the list of available periods.',
        SYS105_EMPTY_PERIODS: 'No period initialised',
        SYS105_EMPTY_PERIODS_HINT: 'The system has no analysis period yet. Import BCTC to create one.',
        SYS105_MOCK_NOTICE: 'Simulated data following the backend contract (fixture).',
    },
} as const

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

// ============ State ============

export const state = ref<ScreenState>('INITIAL')
export const currentPeriodId = ref<string>('')
export const currentPeriodLabel = ref<string>('')
export const asOf = ref<string>('')
export const dataStatus = ref<string>('')
export const availablePeriods = ref<string[]>([])
export const originalPeriodId = ref<string>('')
export const hasChanges = ref(false)
export const errors = reactive<FormErrors>({})
export const saveError = ref<string | null>(null)
export const loadError = ref<string | null>(null)

// ============ Computed ============

export const isLoading = computed((): boolean => state.value === 'LOADING')
export const isSaving = computed((): boolean => state.value === 'SAVING')
export const isError = computed((): boolean => state.value === 'ERROR')
export const isSaved = computed((): boolean => state.value === 'SAVED')
export const isEmpty = computed((): boolean => state.value === 'EMPTY')

export const canSave = computed((): boolean => {
    return (
        (state.value === 'LOADED' || state.value === 'DIRTY') &&
        !!currentPeriodId.value &&
        hasChanges.value
    )
})

export const showSaveOrCancel = computed((): boolean => hasChanges.value)

export const getStateLabel = computed((): string => {
    switch (state.value) {
        case 'LOADING': return t('SYS105_LOADING')
        case 'ERROR': return saveError.value || loadError.value || t('SYS105_ERROR')
        case 'SAVED': return t('SYS105_SAVED')
        case 'EMPTY': return t('SYS105_EMPTY_PERIODS_HINT')
        default: return ''
    }
})

/** Chuẩn hoá `dataStatus` của backend về enum 3 trạng thái của domain. */
export const normalizedDataStatus = computed<DataStatus>(() => {
    switch (dataStatus.value) {
        case 'has_bctc': return 'READY'
        case 'incomplete': return 'INCOMPLETE'
        case 'stale': return 'STALE'
        default: return 'UNKNOWN'
    }
})

export const dataStatusLabel = computed((): string => {
    switch (normalizedDataStatus.value) {
        case 'READY': return t('SYS105_STATUS_READY')
        case 'INCOMPLETE': return t('SYS105_STATUS_INCOMPLETE')
        case 'STALE': return t('SYS105_STATUS_STALE')
        default: return t('SYS105_STATUS_UNKNOWN')
    }
})

/** Nhãn kỳ hiển thị — server cung cấp cho kỳ hiện tại, các kỳ còn lại suy ra từ id. */
export function periodLabel(periodId: string): string {
    const quarter = /^(\d{4})-Q([1-4])$/.exec(periodId)
    if (quarter) return `Q${quarter[2]}/${quarter[1]}`
    const month = /^(\d{4})-(\d{2})$/.exec(periodId)
    if (month) return `${month[2]}/${month[1]}`
    return periodId
}

/** Ngày chốt dữ liệu — chỉ kỳ hiện tại có `asOf` từ backend. */
export function periodAsOf(periodId: string): string {
    return periodId === currentPeriodId.value ? asOf.value : '—'
}

// ============ Validation ============

export function validateForm(): boolean {
    if (!currentPeriodId.value) {
        errors.periodId = t('SYS105_VALIDATION_REQUIRED')
        return false
    }
    if (!availablePeriods.value.includes(currentPeriodId.value)) {
        errors.periodId = t('SYS105_VALIDATION_UNKNOWN')
        return false
    }
    errors.periodId = undefined
    return true
}

// ============ Actions ============

export async function loadData(): Promise<void> {
    state.value = 'LOADING'
    loadError.value = null
    saveError.value = null
    errors.periodId = undefined

    try {
        const res = await getCurrentPeriod()
        currentPeriodId.value = res.periodId
        currentPeriodLabel.value = res.periodLabel
        originalPeriodId.value = res.periodId
        asOf.value = res.asOf
        dataStatus.value = res.dataStatus
        availablePeriods.value = res.availablePeriods
        hasChanges.value = false
        state.value = res.availablePeriods.length === 0 ? 'EMPTY' : 'LOADED'
    } catch (e) {
        loadError.value = t('SYS105_ERROR')
        state.value = 'ERROR'
    }
}

export function onPeriodChange(periodId: string): void {
    currentPeriodId.value = periodId
    currentPeriodLabel.value = periodLabel(periodId)
    hasChanges.value = true
    errors.periodId = undefined
    state.value = 'DIRTY'
}

export async function onSave(): Promise<boolean> {
    if (!validateForm()) {
        state.value = 'ERROR'
        return false
    }

    state.value = 'SAVING'
    saveError.value = null

    try {
        const res = await updateCurrentPeriod({
            periodId: currentPeriodId.value,
            periodLabel: currentPeriodLabel.value,
        })
        currentPeriodLabel.value = res.periodLabel
        originalPeriodId.value = currentPeriodId.value
        asOf.value = res.asOf
        dataStatus.value = res.dataStatus
        hasChanges.value = false
        state.value = 'SAVED'

        setTimeout(() => {
            if (state.value === 'SAVED') {
                state.value = 'LOADED'
            }
        }, 3000)

        return true
    } catch (e) {
        saveError.value = t('SYS105_ERROR_RETRY')
        state.value = 'ERROR'
        return false
    }
}

export function onCancel(): boolean {
    if (hasChanges.value) {
        const confirmed = confirm(t('SYS105_CHANGES_DISCARDED'))
        if (!confirmed) return false
    }
    currentPeriodId.value = originalPeriodId.value
    currentPeriodLabel.value = periodLabel(originalPeriodId.value)
    hasChanges.value = false
    errors.periodId = undefined
    state.value = 'LOADED'
    return true
}

export async function onRetry(): Promise<void> {
    await loadData()
}
