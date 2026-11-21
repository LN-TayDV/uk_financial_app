import {currentLang} from '@/composables/useLanguage'

/**
 * GOV002 — Trạng thái Hợp nhất (Consolidation Status)
 * ViewModel — Logic & State
 *
 * SPEC trace: .claude/screens/GOV/002/a/SPEC.md
 * DOMAIN
 *   Bounded Context: Consolidation Governance
 *   DTO: ConsolidationStatusDTO (§7.2) — summary + items[] theo đơn vị
 *
 * I18N: keys numeric `GOV002_{N}` theo SPEC §13 (singleton prefix rule).
 */
import {computed, ref} from 'vue'

export const i18n = {
    vi: {
        'GOV002A_1': 'Trạng thái Hợp nhất',
        'GOV002A_10': 'Lỗi tải dữ liệu',
        'GOV002A_11': 'Thử lại',
        'GOV002A_12': 'Làm mới',
        'GOV002A_13': 'Hợp nhất BCTC',
        'GOV002A_14': 'Đơn vị',
        'GOV002A_15': 'Trạng thái hợp nhất',
        'GOV002A_16': 'Xuất Excel',
        'GOV002A_17': 'Quay lại',
        'GOV002A_18': 'Đơn vị',
        'GOV002A_19': 'Mã',
        'GOV002A_2': 'Cập nhật cuối',
        'GOV002A_20': 'Kỳ',
        'GOV002A_21': 'Trạng thái',
        'GOV002A_22': 'Tiến độ',
        'GOV002A_3': 'Hoàn thành',
        'GOV002A_4': 'Đang xử lý',
        'GOV002A_5': 'Đang chờ',
        'GOV002A_6': 'Tiến độ',
        'GOV002A_7': 'Cập nhật',
        'GOV002A_8': 'Không có dữ liệu',
        'GOV002A_9': 'Đang tải...'
    },
    en: {
        'GOV002A_1': 'Consolidation Status',
        'GOV002A_10': 'Data load error',
        'GOV002A_11': 'Retry',
        'GOV002A_12': 'Refresh',
        'GOV002A_13': 'BCTC Consolidation',
        'GOV002A_14': 'Unit',
        'GOV002A_15': 'Consolidation status',
        'GOV002A_16': 'Export Excel',
        'GOV002A_17': 'Back',
        'GOV002A_18': 'Unit',
        'GOV002A_19': 'Code',
        'GOV002A_2': 'Last Updated',
        'GOV002A_20': 'Period',
        'GOV002A_21': 'Status',
        'GOV002A_22': 'Progress',
        'GOV002A_3': 'Completed',
        'GOV002A_4': 'Processing',
        'GOV002A_5': 'Pending',
        'GOV002A_6': 'Progress',
        'GOV002A_7': 'Updated',
        'GOV002A_8': 'No data',
        'GOV002A_9': 'Loading...'
    },
}

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

// ============================================================
// Types (trace to SPEC §7.2 Result DTO)
// ============================================================
export type ConsolidationStatus = 'DONE' | 'PROCESSING' | 'PENDING'

export interface ConsolidationStatusItem {
    unitId: string
    unitCode: string
    unitName: string
    period: string
    status: ConsolidationStatus
    /** 0–100 */
    progress: number
    lastUpdated: string
}

export interface ConsolidationSummary {
    total: number
    done: number
    processing: number
    pending: number
}

export type GovScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'EMPTY' | 'ERROR'

// ============================================================
// State
// ============================================================
export const screenState = ref<GovScreenState>('INITIAL')
export const errorMessage = ref<string>('')
export const toastMessage = ref('')
export const toastType = ref<'success' | 'error'>('success')
export const showToast = ref(false)

export const selectedPeriodId = ref<string>('Q3/2024')
export const filterUnit = ref<string>('ALL')
export const filterStatus = ref<ConsolidationStatus | 'ALL'>('ALL')

export const consolidationUnits = ref<ConsolidationStatusItem[]>([
    {
        unitId: '1',
        unitCode: 'ABC',
        unitName: 'Công ty TNHH ABC',
        period: 'Q3/2024',
        status: 'DONE',
        progress: 100,
        lastUpdated: '30/09/2024',
    },
    {
        unitId: '2',
        unitCode: 'XYZ',
        unitName: 'Công ty CP XYZ',
        period: 'Q3/2024',
        status: 'DONE',
        progress: 100,
        lastUpdated: '29/09/2024',
    },
    {
        unitId: '3',
        unitCode: 'HCM',
        unitName: 'Chi nhánh HCM',
        period: 'Q3/2024',
        status: 'PROCESSING',
        progress: 65,
        lastUpdated: '15/10/2024',
    },
    {
        unitId: '4',
        unitCode: 'DN',
        unitName: 'Chi nhánh ĐN',
        period: 'Q3/2024',
        status: 'PENDING',
        progress: 0,
        lastUpdated: '10/10/2024',
    },
])

/** Bảng đã lọc theo đơn vị + trạng thái. */
export const filteredUnits = computed(() =>
    consolidationUnits.value.filter(item => {
        if (filterUnit.value !== 'ALL' && item.unitCode !== filterUnit.value) return false
        if (filterStatus.value !== 'ALL' && item.status !== filterStatus.value) return false
        return true
    }),
)

/** Summary của các bản ghi đang hiển thị (SPEC §7.2 ConsolidationStatusDTO.summary). */
export const summary = computed<ConsolidationSummary>(() => {
    const items = filteredUnits.value
    return {
        total: items.length,
        done: items.filter(i => i.status === 'DONE').length,
        processing: items.filter(i => i.status === 'PROCESSING').length,
        pending: items.filter(i => i.status === 'PENDING').length,
    }
})

export const unitOptions = computed(() => [
    {value: 'ALL', label: t('GOV002_5')},
    ...consolidationUnits.value.map(u => ({value: u.unitCode, label: u.unitCode})),
])

// ============================================================
// Actions
// ============================================================
export async function loadData(periodId?: string | null) {
    screenState.value = 'LOADING'
    errorMessage.value = ''
    if (periodId) selectedPeriodId.value = periodId
    try {
        await new Promise(r => setTimeout(r, 300))
        screenState.value = consolidationUnits.value.length === 0 ? 'EMPTY' : 'LOADED'
    } catch {
        screenState.value = 'ERROR'
        errorMessage.value = t('GOV002_18')
    }
}

export function onRefresh() {
    loadData(selectedPeriodId.value)
    showToastMsg(t('GOV002_2'), 'success')
}

export function onExport() {
    showToastMsg(t('GOV002_3'), 'success')
}

export function onRetry() {
    loadData(selectedPeriodId.value)
}

export function formatStatusLabel(status: ConsolidationStatus): string {
    switch (status) {
        case 'DONE':
            return t('GOV002_11')
        case 'PROCESSING':
            return t('GOV002_12')
        default:
            return t('GOV002_13')
    }
}

export function formatStatusBadgeClass(status: ConsolidationStatus): string {
    return `badge--${status.toLowerCase()}`
}

export function showToastMsg(msg: string, type: 'success' | 'error' = 'success') {
    toastMessage.value = msg
    toastType.value = type
    showToast.value = true
    setTimeout(() => {
        showToast.value = false
    }, 3000)
}
