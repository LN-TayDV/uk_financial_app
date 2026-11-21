import {currentLang} from '@/composables/useLanguage'

/**
 * SYS102 ViewModel — Tham số thuế mô hình (Model tax parameters)
 *
 * Capability: C2 — `ModelTaxParams`.
 * Contract:   `GET/PUT /api/v1/sys/tax` → `uk.core/fixtures/api_registry/sys-tax-params.json`
 *             (citLadder theo năm + policyBaseline + vatReference)
 * Downstream: CFN-101 (WACC) dùng CIT của năm hiện hành → hệ số (1−T).
 *
 * ⚠ Domain tách bạch với TAX-001/002: đây là **tham số đầu vào mô hình**, không phải nghĩa vụ thuế.
 *
 * Bằng chứng: `.claude/screens/SYS/SYS_DOMAIN_RESET.md` §3 (C2), §4, §5 (BR-SYS102-01..05)
 * Thiết kế:   `.claude/screens/SYS/SCREEN_SYSTEM_DESIGN.md` §4.2, §6
 */

import {computed, ref} from 'vue'
import {getTaxParams, updateTaxParams} from '@/services/sysApi'
import type {CitLadderEntry, VatReference} from '@/services/sysFixtures'

// ============ Types ============

export type ScreenState =
    | 'INITIAL'
    | 'LOADING'
    | 'LOADED'
    | 'DIRTY'
    | 'SAVING'
    | 'SAVED'
    | 'ERROR'

export interface LadderRow {
    year: number
    citPct: number
    current: boolean
    /** Phân loại nguồn theo contract (`A` = luật, `D` = desk) — giữ nguyên khi lưu. */
    sourceClass: string
}

export interface FieldError {
    field: string
    message: string
}

// ============ i18n ============

export const i18n = {
    vi: {
        'SYS102A_1': 'Tham số thuế mô hình',
        'SYS102A_10': 'Năm hiện hành',
        'SYS102A_11': 'Thêm năm',
        'SYS102A_12': 'Xoá năm',
        'SYS102A_13': 'Tham chiếu GTGT',
        'SYS102A_14': 'Phương pháp GTGT',
        'SYS102A_15': 'Kỳ kê khai GTGT',
        'SYS102A_16': 'Chỉ là tham chiếu — không tham gia công thức WACC.',
        'SYS102A_17': 'Hệ số (1−T) của năm hiện hành',
        'SYS102A_18': 'Hệ số sau thuế',
        'SYS102A_19': 'Đã lưu tham số thuế mô hình',
        'SYS102A_2': 'Thuế suất TNDN dùng cho hệ số (1−T) trong tính WACC',
        'SYS102A_20': 'Không lưu được tham số thuế.',
        'SYS102A_21': 'Bạn có thay đổi chưa lưu. Hủy bỏ?',
        'SYS102A_22': 'Thử lại',
        'SYS102A_23': 'Thay đổi thuế suất sẽ làm CFN-101 tính lại WACC.',
        'SYS102A_24': 'Thuế suất phải nằm trong khoảng 0–50%.',
        'SYS102A_25': 'Thang thuế suất không được thiếu năm.',
        'SYS102A_26': 'Năm không hợp lệ.',
        'SYS102A_27': 'Dữ liệu mô phỏng theo contract backend (fixture).',
        'SYS102A_3': 'Đang tải…',
        'SYS102A_4': 'Đã xảy ra lỗi',
        'SYS102A_5': 'Lưu',
        'SYS102A_6': 'Hủy',
        'SYS102A_7': 'Thang thuế suất TNDN theo năm',
        'SYS102A_8': 'Năm',
        'SYS102A_9': 'Thuế suất (%)'
    },
    en: {
        'SYS102A_1': 'Model tax parameters',
        'SYS102A_10': 'Current year',
        'SYS102A_11': 'Add year',
        'SYS102A_12': 'Remove year',
        'SYS102A_13': 'VAT reference',
        'SYS102A_14': 'VAT method',
        'SYS102A_15': 'VAT filing period',
        'SYS102A_16': 'Reference only — not part of the WACC formula.',
        'SYS102A_17': 'After-tax factor (1−T) for the current year',
        'SYS102A_18': 'After-tax factor',
        'SYS102A_19': 'Model tax parameters saved',
        'SYS102A_2': 'Corporate income tax rate used for the (1−T) factor in WACC',
        'SYS102A_20': 'Could not save the tax parameters.',
        'SYS102A_21': 'You have unsaved changes. Discard?',
        'SYS102A_22': 'Retry',
        'SYS102A_23': 'Changing the tax rate makes CFN-101 recalculate WACC.',
        'SYS102A_24': 'Tax rate must be between 0 and 50%.',
        'SYS102A_25': 'The tax ladder must not skip a year.',
        'SYS102A_26': 'Invalid year.',
        'SYS102A_27': 'Simulated data following the backend contract (fixture).',
        'SYS102A_3': 'Loading…',
        'SYS102A_4': 'Something went wrong',
        'SYS102A_5': 'Save',
        'SYS102A_6': 'Cancel',
        'SYS102A_7': 'Corporate income tax rate ladder by year',
        'SYS102A_8': 'Year',
        'SYS102A_9': 'Tax rate (%)'
    },
} as const

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

// ============ State ============

export const state = ref<ScreenState>('INITIAL')
export const ladder = ref<LadderRow[]>([])
export const originalLadder = ref<LadderRow[]>([])
export const vatReference = ref<VatReference>({method: '', filingPeriod: '', note: ''})
export const defaultCitPct = ref(20)
export const hasChanges = ref(false)
export const fieldErrors = ref<FieldError[]>([])
export const saveError = ref<string | null>(null)
export const loadError = ref<string | null>(null)

// ============ Computed ============

export const isLoading = computed((): boolean => state.value === 'LOADING')
export const isSaving = computed((): boolean => state.value === 'SAVING')
export const isError = computed((): boolean => state.value === 'ERROR')
export const isSaved = computed((): boolean => state.value === 'SAVED')

export const canSave = computed((): boolean => {
    return (
        (state.value === 'LOADED' || state.value === 'DIRTY') &&
        hasChanges.value &&
        validateLadder().length === 0
    )
})

export const showSaveOrCancel = computed((): boolean => hasChanges.value)

export const getStateLabel = computed((): string => {
    switch (state.value) {
        case 'LOADING': return t('SYS102_LOADING')
        case 'ERROR': return saveError.value || loadError.value || t('SYS102_ERROR')
        case 'SAVED': return t('SYS102_SAVED')
        default: return ''
    }
})

/** Năm hiện hành của thang — nguồn: backend đánh dấu `current: true`. */
export const currentRow = computed<LadderRow | undefined>(() =>
    ladder.value.find(row => row.current) ?? ladder.value[ladder.value.length - 1],
)

/** Hệ số (1−T) — công thức Damodaran BC-12 dùng cho WACC. */
export const afterTaxFactor = computed<number>(() => {
    const row = currentRow.value
    if (!row) return 1
    return 1 - row.citPct / 100
})

export function errorFor(field: string): string | undefined {
    return fieldErrors.value.find(e => e.field === field)?.message
}

// ============ Validation ============

export function validateLadder(): FieldError[] {
    const errors: FieldError[] = []
    const sorted = [...ladder.value].sort((a, b) => a.year - b.year)

    sorted.forEach(row => {
        if (!Number.isInteger(row.year) || row.year < 2000 || row.year > 2100) {
            errors.push({field: `year-${row.year}`, message: t('SYS102_ERROR_YEAR')})
        }
        if (!Number.isFinite(row.citPct) || row.citPct < 0 || row.citPct > 50) {
            errors.push({field: `cit-${row.year}`, message: t('SYS102_ERROR_RANGE')})
        }
    })

    // BR-SYS102-05 — ladder phải liên tục, không lỗ hổng năm.
    for (let i = 1; i < sorted.length; i++) {
        if (sorted[i].year !== sorted[i - 1].year + 1) {
            errors.push({field: `gap-${sorted[i].year}`, message: t('SYS102_ERROR_GAP')})
        }
    }

    return errors
}

// ============ Actions ============

function toRows(entries: CitLadderEntry[]): LadderRow[] {
    return entries
        .map(e => ({
            year: e.year,
            citPct: e.citPct,
            current: e.current === true,
            sourceClass: e.sourceClass,
        }))
        .sort((a, b) => a.year - b.year)
}

export async function loadData(): Promise<void> {
    state.value = 'LOADING'
    loadError.value = null
    saveError.value = null
    fieldErrors.value = []

    try {
        const res = await getTaxParams()
        ladder.value = toRows(res.citLadder)
        originalLadder.value = toRows(res.citLadder)
        vatReference.value = {...res.vatReference}
        defaultCitPct.value = res.policyBaseline.defaultCitPct
        hasChanges.value = false
        state.value = 'LOADED'
    } catch (e) {
        loadError.value = t('SYS102_ERROR')
        state.value = 'ERROR'
    }
}

export function onFieldChange(): void {
    hasChanges.value = true
    fieldErrors.value = validateLadder()
    state.value = 'DIRTY'
}

export function addYear(): void {
    const last = ladder.value[ladder.value.length - 1]
    const nextYear = last ? last.year + 1 : new Date().getFullYear()
    ladder.value = [
        ...ladder.value,
        {
            year: nextYear,
            citPct: defaultCitPct.value,
            current: false,
            sourceClass: last?.sourceClass ?? 'A',
        },
    ]
    onFieldChange()
}

export function removeYear(year: number): void {
    if (ladder.value.length <= 1) return
    ladder.value = ladder.value.filter(row => row.year !== year)
    onFieldChange()
}

export async function onSave(): Promise<boolean> {
    fieldErrors.value = validateLadder()
    if (fieldErrors.value.length > 0) {
        state.value = 'ERROR'
        return false
    }

    state.value = 'SAVING'
    saveError.value = null

    try {
        const res = await updateTaxParams({
            citLadder: ladder.value.map(row => ({
                year: row.year,
                citPct: row.citPct,
                sourceClass: row.sourceClass,
                current: row.current,
            })),
            vatReference: vatReference.value,
        })
        ladder.value = toRows(res.citLadder)
        originalLadder.value = toRows(res.citLadder)
        hasChanges.value = false
        state.value = 'SAVED'

        setTimeout(() => {
            if (state.value === 'SAVED') {
                state.value = 'LOADED'
            }
        }, 3000)

        return true
    } catch (e) {
        saveError.value = t('SYS102_ERROR_RETRY')
        state.value = 'ERROR'
        return false
    }
}

export function onCancel(): boolean {
    if (hasChanges.value) {
        const confirmed = confirm(t('SYS102_CHANGES_DISCARDED'))
        if (!confirmed) return false
    }
    ladder.value = originalLadder.value.map(row => ({...row}))
    hasChanges.value = false
    fieldErrors.value = []
    state.value = 'LOADED'
    return true
}

export async function onRetry(): Promise<void> {
    await loadData()
}
