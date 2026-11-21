/**
 * APA-101.a — Hạn mức tín dụng & Kỳ hạn (Partner Credit Limit & Payment Terms)
 * ViewModel — Logic & State
 *
 * SPEC:   .claude/screens/APA/101/a/SPEC.md
 * DOMAIN: .claude/screens/APA/101/a/domain/
 *   - design.md          → Partner aggregate root (APAR sub-context)
 *   - service/ALGO-APA-012 → listPartners
 *   - service/ALGO-APA-013 → upsertPartner
 *   - service/ALGO-APA-014 → getAgingBuckets (READONLY)
 * ENTITY: entity/design.md → partner
 *
 * Pattern: SDL-A / T2 — Settings Form
 * Zone:    Z-CMD (action bar) + Z-WORK (tabs + table + form)
 */

import {computed, ref} from 'vue'
import {currentLang} from '@/composables/useLanguage'

// ============================================================
// LAYER 1: I18N — vi.json keys (53 keys, pattern APA101_{N})
// ============================================================
export const i18n = {
    vi: {
        'APA101A_1': 'Hạn mức tín dụng & Kỳ hạn',
        'APA101A_10': 'Cập nhật đối tác',
        'APA101A_11': 'Tên đối tác',
        'APA101A_12': 'Thêm đối tác',
        'APA101A_13': 'Loại đối tác',
        'APA101A_14': 'Hạn mức tín dụng',
        'APA101A_15': 'Kỳ hạn thanh toán',
        'APA101A_16': '% Chiết khấu sớm',
        'APA101A_17': '% Cảnh báo',
        'APA101A_18': 'Lưu',
        'APA101A_19': 'Hủy',
        'APA101A_2': 'Hạn mức',
        'APA101A_20': 'Trong hạn',
        'APA101A_21': '1–30 ngày',
        'APA101A_22': '31–60 ngày',
        'APA101A_23': 'Nhập danh sách',
        'APA101A_24': '61–90 ngày',
        'APA101A_25': 'Trên 90 ngày',
        'APA101A_26': 'Mã bucket',
        'APA101A_27': 'Nhãn',
        'APA101A_28': 'Số ngày',
        'APA101A_29': 'Không thể chỉnh sửa',
        'APA101A_3': 'Kỳ hạn',
        'APA101A_30': 'Chưa có đối tác nào. Nhấn "Thêm đối tác" để bắt đầu.',
        'APA101A_31': 'Không tải được danh sách đối tác. Thử lại.',
        'APA101A_32': 'Thử lại',
        'APA101A_33': 'Tên đối tác không được để trống',
        'APA101A_34': 'Hạn mức đối tác',
        'APA101A_35': 'Hạn mức phải lớn hơn 0',
        'APA101A_36': 'Kỳ hạn phải từ 1 đến 365 ngày',
        'APA101A_37': 'Tỷ lệ phải từ 0% đến 100%',
        'APA101A_38': 'Ngưỡng cảnh báo phải từ 50% đến 100%',
        'APA101A_39': 'Đã thêm đối tác thành công',
        'APA101A_4': 'ngày',
        'APA101A_40': 'Đã cập nhật đối tác thành công',
        'APA101A_41': 'Khách hàng',
        'APA101A_42': 'Nhà cung cấp',
        'APA101A_43': 'Có lỗi xảy ra. Vui lòng thử lại.',
        'APA101A_44': 'Xóa',
        'APA101A_45': 'Chuẩn Aging',
        'APA101A_46': 'Bạn có chắc chắn muốn xóa đối tác này?',
        'APA101A_47': 'Đã xóa đối tác',
        'APA101A_48': 'Tên đối tác đã tồn tại cho loại này',
        'APA101A_49': 'Đang phát triển',
        'APA101A_5': '% CK sớm',
        'APA101A_50': 'Tìm kiếm...',
        'APA101A_51': 'Danh sách đối tác',
        'APA101A_52': 'Đối tác',
        'APA101A_53': 'Loại',
        'APA101A_54': '← Quay lại',
        'APA101A_6': '% Cảnh báo',
        'APA101A_7': 'Thao tác',
        'APA101A_8': 'Sửa',
        'APA101A_9': 'Đăng ký'
    },
    en: {
        'APA101A_1': 'Credit Limits & Payment Terms',
        'APA101A_10': 'Update Partner',
        'APA101A_11': 'Partner Name',
        'APA101A_12': 'Add Partner',
        'APA101A_13': 'Partner Type',
        'APA101A_14': 'Credit Limit',
        'APA101A_15': 'Payment Terms',
        'APA101A_16': 'Early Discount Rate',
        'APA101A_17': 'Warning Threshold',
        'APA101A_18': 'Save',
        'APA101A_19': 'Cancel',
        'APA101A_2': 'Credit Limit',
        'APA101A_20': 'Current',
        'APA101A_21': '1–30 days',
        'APA101A_22': '31–60 days',
        'APA101A_23': 'Import Master',
        'APA101A_24': '61–90 days',
        'APA101A_25': 'Over 90 days',
        'APA101A_26': 'Bucket ID',
        'APA101A_27': 'Label',
        'APA101A_28': 'Days',
        'APA101A_29': 'Cannot be modified',
        'APA101A_3': 'Payment Terms',
        'APA101A_30': 'No partners configured. Click "Add Partner" to get started.',
        'APA101A_31': 'Unable to load partner list. Please retry.',
        'APA101A_32': 'Retry',
        'APA101A_33': 'Partner name is required',
        'APA101A_34': 'Partner Limits',
        'APA101A_35': 'Credit limit must be greater than 0',
        'APA101A_36': 'Payment terms must be between 1 and 365 days',
        'APA101A_37': 'Rate must be between 0% and 100%',
        'APA101A_38': 'Warning threshold must be between 50% and 100%',
        'APA101A_39': 'Partner added successfully',
        'APA101A_4': 'days',
        'APA101A_40': 'Partner updated successfully',
        'APA101A_41': 'Customer',
        'APA101A_42': 'Supplier',
        'APA101A_43': 'An error occurred. Please try again.',
        'APA101A_44': 'Delete',
        'APA101A_45': 'Aging Standard',
        'APA101A_46': 'Are you sure you want to delete this partner?',
        'APA101A_47': 'Partner deleted',
        'APA101A_48': 'A partner with this name already exists for this type',
        'APA101A_49': 'In development',
        'APA101A_5': 'Early Discount %',
        'APA101A_50': 'Search...',
        'APA101A_51': 'Partner List',
        'APA101A_52': 'Partner',
        'APA101A_53': 'Type',
        'APA101A_54': '← Back',
        'APA101A_6': 'Warning %',
        'APA101A_7': 'Action',
        'APA101A_8': 'Edit',
        'APA101A_9': 'Register'
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

// ============================================================
// LAYER 2: DOMAIN TYPES — per entity/design.md
// ============================================================

/** Partner — Aggregate Root per entity/design.md#partner */
export interface Partner {
    id: string
    companyId: string
    name: string
    partnerCode: string
    partnerType: 'CUSTOMER' | 'SUPPLIER'
    creditLimit: number
    paymentDays: number
    earlyDiscountRate: number
    warningPct: number
    utilizationPct: number
    expiryDate: string | null
    createdAt: string
    updatedAt: string
}

/** AgingBucket — READONLY shared catalog */
export interface AgingBucket {
    bucketId: 'CURRENT' | 'PD1_30' | 'PD31_60' | 'PD61_90' | 'PD90P'
    label: string
    minDays: number
    maxDays: number
    warningPct: number
}

/** Warning threshold per partner per bucket */
export interface WarningThreshold {
    partnerId: string
    partnerName: string
    bucketId: AgingBucket['bucketId']
    warningPct: number
    overLimitAction: string
}

/** Partner form state */
export interface PartnerFormData {
    id?: string
    name: string
    partnerCode: string
    partnerType: 'CUSTOMER' | 'SUPPLIER'
    creditLimit: number
    paymentDays: number
    earlyDiscountRate: number
    warningPct: number
}

// ============================================================
// LAYER 3: DOMAIN SERVICE — per ALGO-APA-012 to ALGO-APA-014
// ============================================================

export class PartnerService {

    /** ALGO-APA-012: listPartners */
    static getPartners(): Partner[] {
        return [
            {
                id: 'p-001', companyId: 'cmp-001',
                name: 'NPP-VNM', partnerCode: 'KH-001', partnerType: 'CUSTOMER',
                creditLimit: 2_500_000_000_000, paymentDays: 60,
                earlyDiscountRate: 2.0, warningPct: 80, utilizationPct: 72,
                expiryDate: '30/06/2026',
                createdAt: '2024-01-15T00:00:00Z', updatedAt: '2026-06-30T00:00:00Z',
            },
            {
                id: 'p-002', companyId: 'cmp-001',
                name: 'NPP-FPT', partnerCode: 'KH-002', partnerType: 'CUSTOMER',
                creditLimit: 1_200_000_000_000, paymentDays: 45,
                earlyDiscountRate: 2.0, warningPct: 80, utilizationPct: 55,
                expiryDate: '30/06/2026',
                createdAt: '2024-02-20T00:00:00Z', updatedAt: '2026-06-30T00:00:00Z',
            },
            {
                id: 'p-003', companyId: 'cmp-001',
                name: 'NCC-X', partnerCode: 'NCC-001', partnerType: 'SUPPLIER',
                creditLimit: 500_000_000_000, paymentDays: 30,
                earlyDiscountRate: 1.5, warningPct: 80, utilizationPct: 40,
                expiryDate: '30/06/2026',
                createdAt: '2024-03-10T00:00:00Z', updatedAt: '2026-06-30T00:00:00Z',
            },
            {
                id: 'p-004', companyId: 'cmp-001',
                name: 'NPP-VHM', partnerCode: 'KH-003', partnerType: 'CUSTOMER',
                creditLimit: 3_000_000_000_000, paymentDays: 90,
                earlyDiscountRate: 2.5, warningPct: 80, utilizationPct: 88,
                expiryDate: '30/06/2026',
                createdAt: '2024-04-05T00:00:00Z', updatedAt: '2026-06-30T00:00:00Z',
            },
            {
                id: 'p-005', companyId: 'cmp-001',
                name: 'NPP-HPG', partnerCode: 'KH-004', partnerType: 'CUSTOMER',
                creditLimit: 1_800_000_000_000, paymentDays: 45,
                earlyDiscountRate: 2.0, warningPct: 80, utilizationPct: 63,
                expiryDate: '30/06/2026',
                createdAt: '2024-05-15T00:00:00Z', updatedAt: '2026-06-30T00:00:00Z',
            },
        ]
    }

    /** ALGO-APA-014: getAgingBuckets (READONLY) */
    static getAgingBuckets(): AgingBucket[] {
        return [
            {bucketId: 'CURRENT', label: 'Trong hạn', minDays: -1, maxDays: 0, warningPct: 0},
            {bucketId: 'PD1_30', label: '1–30 ngày', minDays: 1, maxDays: 30, warningPct: 50},
            {bucketId: 'PD31_60', label: '31–60 ngày', minDays: 31, maxDays: 60, warningPct: 70},
            {bucketId: 'PD61_90', label: '61–90 ngày', minDays: 61, maxDays: 90, warningPct: 80},
            {bucketId: 'PD90P', label: 'Trên 90 ngày', minDays: 91, maxDays: -1, warningPct: 100},
        ]
    }

    /** ALGO-APA-014: getWarningThresholds (per partner per bucket) */
    static getWarningThresholds(): WarningThreshold[] {
        return [
            {
                partnerId: 'p-001', partnerName: 'NPP-VNM',
                bucketId: 'PD31_60', warningPct: 70, overLimitAction: 'Cảnh báo + khóa đặt hàng',
            },
            {
                partnerId: 'p-002', partnerName: 'NPP-FPT',
                bucketId: 'PD61_90', warningPct: 80, overLimitAction: 'Cảnh báo',
            },
        ]
    }
}

// ============================================================
// LAYER 4: SCREEN STATE — per SPEC §9
// ============================================================

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'EMPTY' | 'ERROR' | 'FORM_OPEN' | 'FORM_SUBMITTING' | 'FORM_ERROR'
export type Tab = 'CREDIT_LIMITS' | 'AGING_STANDARD' | 'WARNING_THRESHOLDS'

export const screenState = ref<ScreenState>('INITIAL')
export const activeTab = ref<Tab>('CREDIT_LIMITS')

export const partners = ref<Partner[]>([])
export const agingBuckets = ref<AgingBucket[]>([])
export const warningThresholds = ref<WarningThreshold[]>([])

export const searchQuery = ref<string>('')
export const formMode = ref<'CREATE' | 'EDIT'>('CREATE')
export const partnerForm = ref<PartnerFormData>({
    name: '',
    partnerCode: '',
    partnerType: 'CUSTOMER',
    creditLimit: 0,
    paymentDays: 30,
    earlyDiscountRate: 0,
    warningPct: 80,
})

export const formErrors = ref<Record<string, string>>({})
export const errorMessage = ref<string>('')

// Delete confirmation
export const deleteConfirmOpen = ref<boolean>(false)
export const deleteTargetId = ref<string | null>(null)
export const deleteTargetName = ref<string>('')

// Toast state
export const showToast = ref<boolean>(false)
export const toastMessage = ref<string>('')
export const toastType = ref<'success' | 'error'>('success')

// ============================================================
// LAYER 5: COMPUTED
// ============================================================

export const filteredPartners = computed((): Partner[] => {
    if (!searchQuery.value) return partners.value
    const q = searchQuery.value.toLowerCase()
    return partners.value.filter(p => p.name.toLowerCase().includes(q) || p.partnerCode.toLowerCase().includes(q))
})

export const utilizationStatus = (p: Partner): 'WITHIN' | 'NEAR' | 'OVER' => {
    if (p.utilizationPct >= 100) return 'OVER'
    if (p.utilizationPct >= 80) return 'NEAR'
    return 'WITHIN'
}

export const utilizationBadgeClass = (p: Partner): string => {
    const s = utilizationStatus(p)
    return s === 'OVER' ? 'badge--red' : s === 'NEAR' ? 'badge--yellow' : 'badge--green'
}

export const utilizationBadgeText = (p: Partner): string => {
    const s = utilizationStatus(p)
    return s === 'OVER' ? 'Over' : s === 'NEAR' ? 'Near' : 'Within'
}

// ============================================================
// LAYER 6: ACTIONS
// ============================================================

export async function loadData() {
    screenState.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 200))
        partners.value = PartnerService.getPartners()
        agingBuckets.value = PartnerService.getAgingBuckets()
        warningThresholds.value = PartnerService.getWarningThresholds()
        screenState.value = partners.value.length === 0 ? 'EMPTY' : 'LOADED'
    } catch {
        screenState.value = 'ERROR'
    }
}

export function setTab(tab: Tab) {
    activeTab.value = tab
}

export function openAddForm() {
    formMode.value = 'CREATE'
    partnerForm.value = {
        name: '',
        partnerCode: '',
        partnerType: 'CUSTOMER',
        creditLimit: 0,
        paymentDays: 30,
        earlyDiscountRate: 0,
        warningPct: 80,
    }
    formErrors.value = {}
    screenState.value = 'FORM_OPEN'
}

export function openEditForm(partner: Partner) {
    formMode.value = 'EDIT'
    partnerForm.value = {
        id: partner.id,
        name: partner.name,
        partnerCode: partner.partnerCode,
        partnerType: partner.partnerType,
        creditLimit: partner.creditLimit,
        paymentDays: partner.paymentDays,
        earlyDiscountRate: partner.earlyDiscountRate,
        warningPct: partner.warningPct,
    }
    formErrors.value = {}
    screenState.value = 'FORM_OPEN'
}

export function cancelForm() {
    screenState.value = partners.value.length === 0 ? 'EMPTY' : 'LOADED'
    formErrors.value = {}
}

function validate(): boolean {
    const errors: Record<string, string> = {}
    if (!partnerForm.value.name || partnerForm.value.name.trim() === '') {
        errors['name'] = t('APA101_39')
    }
    if (partnerForm.value.creditLimit <= 0) {
        errors['creditLimit'] = t('APA101_40')
    }
    if (partnerForm.value.paymentDays < 1 || partnerForm.value.paymentDays > 365) {
        errors['paymentDays'] = t('APA101_41')
    }
    if (partnerForm.value.earlyDiscountRate < 0 || partnerForm.value.earlyDiscountRate > 100) {
        errors['earlyDiscountRate'] = t('APA101_42')
    }
    if (partnerForm.value.warningPct < 50 || partnerForm.value.warningPct > 100) {
        errors['warningPct'] = t('APA101_43')
    }
    formErrors.value = errors
    return Object.keys(errors).length === 0
}

export async function savePartner() {
    if (!validate()) {
        screenState.value = 'FORM_ERROR'
        return
    }
    screenState.value = 'FORM_SUBMITTING'
    try {
        await new Promise(r => setTimeout(r, 300))
        if (formMode.value === 'CREATE') {
            const newPartner: Partner = {
                id: 'p-' + (partners.value.length + 1).toString().padStart(3, '0'),
                companyId: 'cmp-001',
                name: partnerForm.value.name,
                partnerCode: partnerForm.value.partnerCode,
                partnerType: partnerForm.value.partnerType,
                creditLimit: partnerForm.value.creditLimit,
                paymentDays: partnerForm.value.paymentDays,
                earlyDiscountRate: partnerForm.value.earlyDiscountRate,
                warningPct: partnerForm.value.warningPct,
                utilizationPct: 0,
                expiryDate: null,
                createdAt: new Date().toISOString(),
                updatedAt: new Date().toISOString(),
            }
            partners.value.push(newPartner)
        } else {
            const idx = partners.value.findIndex(p => p.id === partnerForm.value.id)
            if (idx !== -1) {
                partners.value[idx] = {
                    ...partners.value[idx],
                    name: partnerForm.value.name,
                    partnerCode: partnerForm.value.partnerCode,
                    partnerType: partnerForm.value.partnerType,
                    creditLimit: partnerForm.value.creditLimit,
                    paymentDays: partnerForm.value.paymentDays,
                    earlyDiscountRate: partnerForm.value.earlyDiscountRate,
                    warningPct: partnerForm.value.warningPct,
                    updatedAt: new Date().toISOString(),
                }
            }
        }
        showToastMsg(formMode.value === 'CREATE' ? t('APA101_44') : t('APA101_45'), 'success')
        screenState.value = 'LOADED'
    } catch {
        screenState.value = 'FORM_ERROR'
    }
}

export function openDeleteConfirm(partner: Partner) {
    deleteTargetId.value = partner.id
    deleteTargetName.value = partner.name
    deleteConfirmOpen.value = true
}

export function closeDeleteConfirm() {
    deleteConfirmOpen.value = false
    deleteTargetId.value = null
    deleteTargetName.value = ''
}

export async function deletePartner() {
    if (!deleteTargetId.value) return
    partners.value = partners.value.filter(p => p.id !== deleteTargetId.value)
    closeDeleteConfirm()
    showToastMsg(t('APA101_51'), 'success')
    if (partners.value.length === 0) {
        screenState.value = 'EMPTY'
    } else {
        screenState.value = 'LOADED'
    }
}

export async function retry() {
    await loadData()
}

export function showToastMsg(msg: string, type: 'success' | 'error' = 'success') {
    toastMessage.value = msg
    toastType.value = type
    showToast.value = true
    setTimeout(() => {
        showToast.value = false
    }, 3000)
}

// ============================================================
// LAYER 7: FORMAT HELPERS
// ============================================================

export function formatVND(amount: number): string {
    if (amount >= 1_000_000_000_000) {
        return (amount / 1_000_000_000_000).toFixed(1) + ' nghìn tỷ'
    }
    if (amount >= 1_000_000_000) {
        return (amount / 1_000_000_000).toFixed(1) + ' tỷ'
    }
    if (amount >= 100_000) {
        return (amount / 1_000_000).toFixed(1) + ' triệu'
    }
    return amount.toLocaleString('vi-VN') + ' đ'
}

export function partnerTypeLabel(type: Partner['partnerType']): string {
    if (type === 'CUSTOMER') return t('APA101_46')
    return t('APA101_47')
}

export function partnerTypeColor(type: Partner['partnerType']): string {
    if (type === 'CUSTOMER') return 'blue'
    return 'purple'
}
