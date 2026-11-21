import {currentLang} from '@/composables/useLanguage'
import {computed, ref} from 'vue'
import {derived, evidence} from '@/services/cfnModel'

/**
 * CFN-102 — Cam kết tín dụng (Covenant) — SoT per SPEC §1 + design.md.
 * Re-authored 2026-12-19 (M-13): was "Cấu hình Báo cáo Tài chính" (financial
 * report config — a TSX/presentation concern); SPEC identity is covenant
 * configuration (ICR / Nợ-EBITDA / Current-ratio thresholds) feeding HOME alerts
 * and CFN/002 headroom.
 *
 * Evidence labels:
 *  ICR / Debt-EBITDA as risk descriptors — EVIDENCE `BR-02-elton9-Leverage-001`.
 *  Headroom % + alert rule — DERIVED (contractual, no book formula).
 *  Config thresholds are user input — nothing is pre-filled with invented values.
 */
export const i18n = {
    vi: {
        'CFN102A_1': 'Thêm covenant',
        'CFN102A_10': 'Sửa',
        'CFN102A_11': 'Đã xảy ra lỗi',
        'CFN102A_12': 'ICR tối thiểu',
        'CFN102A_13': 'Danh sách covenant theo NH cho vay',
        'CFN102A_14': 'Đang tải...',
        'CFN102A_15': 'Chưa có dữ liệu',
        'CFN102A_16': 'EVIDENCE (ICR/Nợ-EBITDA · Elton 9th p164 · BR-02-elton9-Leverage-001) · DERIVED (headroom %, ngưỡng cảnh báo) · Ngưỡng do CFO/KTT nhập',
        'CFN102A_17': 'Làm mới',
        'CFN102A_18': 'Lưu',
        'CFN102A_19': 'Đã lưu covenant',
        'CFN102A_2': 'Ngưỡng cảnh báo',
        'CFN102A_20': 'Tìm kiếm',
        'CFN102A_21': 'Thành công',
        'CFN102A_22': 'Ngưỡng cảnh báo phải 50-100%',
        'CFN102A_23': 'Bắt buộc',
        'CFN102A_24': 'Mỗi ngân hàng chỉ có 1 covenant active',
        'CFN102A_25': 'Ngưỡng phải > 0',
        'CFN102A_3': 'Ngân hàng cho vay',
        'CFN102A_4': 'Hủy',
        'CFN102A_5': 'Xác nhận',
        'CFN102A_6': 'Hệ số thanh toán TT',
        'CFN102A_7': 'Nợ/EBITDA tối đa',
        'CFN102A_8': 'Xóa',
        'CFN102A_9': 'Đã xoá covenant'
    },
    en: {
        'CFN102A_1': 'Add covenant',
        'CFN102A_10': 'Edit',
        'CFN102A_11': 'Error occurred',
        'CFN102A_12': 'Minimum ICR',
        'CFN102A_13': 'Covenant list by lending bank',
        'CFN102A_14': 'Loading...',
        'CFN102A_15': 'No data',
        'CFN102A_16': 'EVIDENCE (ICR/Debt-EBITDA · Elton 9th p164 · BR-02-elton9-Leverage-001) · DERIVED (headroom %, warning threshold) · Thresholds entered by CFO/KTT',
        'CFN102A_17': 'Refresh',
        'CFN102A_18': 'Save',
        'CFN102A_19': 'Covenant saved',
        'CFN102A_2': 'Warning threshold',
        'CFN102A_20': 'Search',
        'CFN102A_21': 'Success',
        'CFN102A_22': 'Warning threshold must be 50-100%',
        'CFN102A_23': 'Required',
        'CFN102A_24': 'Each bank may have only 1 active covenant',
        'CFN102A_25': 'Threshold must be > 0',
        'CFN102A_3': 'Lending bank',
        'CFN102A_4': 'Cancel',
        'CFN102A_5': 'Confirm',
        'CFN102A_6': 'Minimum Current Ratio',
        'CFN102A_7': 'Maximum Debt/EBITDA',
        'CFN102A_8': 'Delete',
        'CFN102A_9': 'Covenant deleted'
    }
}

export type I18nKey = keyof typeof i18n.vi
export function t(key: I18nKey): string {
    return ((i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key]) || key
}

/** Provenance for the covenant metrics this screen configures (shown in the UI). */
export const covenantProvenance = {
    icr: evidence('BR-02-elton9-Leverage-001', 'ICR / interest coverage as a financial-risk descriptor', 'p164'),
    headroom: derived('Headroom % = (actual − threshold)/threshold × 100 — contractual rule, no book formula')
}

export const screenState = ref('INITIAL')
export const showToast = ref(false)
export const toastMessage = ref('')
export const toastType = ref<'success' | 'error'>('success')
export const showModal = ref(false)
export const modalMode = ref<'add' | 'edit'>('add')
export const searchQuery = ref('')

export interface CovenantConfig {
    id: string
    bankName: string
    icrMin: number
    debtEbitdaMax: number
    currentRatioMin: number
    alertThreshold: number
    active: boolean
}

/** The covenant set is user configuration — starts empty (no invented rows). */
export const covenants = ref<CovenantConfig[]>([])

export const editingItem = ref<CovenantConfig | null>(null)

export const filteredItems = computed(() => {
    const q = searchQuery.value.trim().toLowerCase()
    if (!q) return [...covenants.value]
    return covenants.value.filter(c => c.bankName.toLowerCase().includes(q))
})

export function showToastMsg(msg: string, type: 'success' | 'error' = 'success') {
    toastMessage.value = msg
    toastType.value = type
    showToast.value = true
    setTimeout(() => {showToast.value = false}, 3000)
}

export function searchItems(query: string) {
    searchQuery.value = query
}

export function openAddModal() {
    modalMode.value = 'add'
    editingItem.value = {
        id: '',
        bankName: '',
        icrMin: 0,
        debtEbitdaMax: 0,
        currentRatioMin: 0,
        alertThreshold: 90,
        active: true
    }
    showModal.value = true
}

export function openEditModal(item: CovenantConfig) {
    modalMode.value = 'edit'
    editingItem.value = {...item}
    showModal.value = true
}

export function closeModal() {
    showModal.value = false
    editingItem.value = null
}

/** design.md §Validation Rules — returns an error key, or null when valid. */
export function validate(item: CovenantConfig): string | null {
    if (!item.bankName || !item.bankName.trim()) return 'validationBank'
    if (item.icrMin <= 0 || item.debtEbitdaMax <= 0 || item.currentRatioMin <= 0) return 'validationThreshold'
    if (item.alertThreshold < 50 || item.alertThreshold > 100) return 'validationAlert'
    const duplicate = covenants.value.some(
        c => c.active && c.bankName === item.bankName && c.id !== item.id
    )
    if (duplicate) return 'validationDuplicate'
    return null
}

export async function saveItem() {
    const item = editingItem.value
    if (!item) return
    const error = validate(item)
    if (error) {
        showToastMsg(t(error as I18nKey), 'error')
        return
    }
    if (modalMode.value === 'add') {
        covenants.value.push({...item, id: `CV-${covenants.value.length + 1}`})
    } else {
        const idx = covenants.value.findIndex(c => c.id === item.id)
        if (idx >= 0) covenants.value[idx] = {...item}
    }
    closeModal()
    showToastMsg(t('saved'), 'success')
}

export async function deleteItem(id: string) {
    covenants.value = covenants.value.filter(c => c.id !== id)
    showToastMsg(t('deleted'), 'success')
}

export async function refreshData() {
    screenState.value = 'LOADING'
    await new Promise(r => setTimeout(r, 500))
    screenState.value = 'LOADED'
}

export async function loadData() {
    screenState.value = 'LOADING'
    await new Promise(r => setTimeout(r, 500))
    screenState.value = 'LOADED'
}
