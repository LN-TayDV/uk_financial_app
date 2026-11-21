import {currentLang} from '@/composables/useLanguage'
import {computed, ref} from 'vue'

/**
 * DAT-004 — AR/AP
 * Child of DAT-001. Công nợ phải thu / phải trả, aging buckets.
 *
 * Traceability:
 * - DTOs: PartnerDTO, ARAPItemDTO, AgingBucketDTO
 * - States: INITIAL, LOADING, LOADED, AGING, MARKING, ERROR
 * - I18N: DAT004_1..17 (vi/en parity)
 */

export const i18n = {
    vi: {
        'DAT004A_1': 'Công nợ phải thu / phải trả',
        'DAT004A_10': 'Phải thu (AR)',
        'DAT004A_11': 'Phải trả (AP)',
        'DAT004A_12': 'Tất cả đối tác',
        'DAT004A_13': 'Tổng phải thu mở',
        'DAT004A_14': 'Tổng phải trả mở',
        'DAT004A_15': 'Số quá hạn',
        'DAT004A_16': 'Phiếu quá hạn',
        'DAT004A_17': 'Danh sách phải thu',
        'DAT004A_2': 'Danh sách phải trả',
        'DAT004A_3': 'Số phiếu',
        'DAT004A_4': 'Đối tác',
        'DAT004A_5': 'Tính aging',
        'DAT004A_6': 'Xuất aging',
        'DAT004A_7': 'Đánh dấu đã thanh',
        'DAT004A_8': 'Không có phiếu nào.',
        'DAT004A_9': 'Đã xảy ra lỗi',
        'DAT004A_18': 'Nháp',
        'DAT004A_19': 'Đã chốt'
    },
    en: {
        'DAT004A_1': 'AR/AP',
        'DAT004A_10': 'Accounts Receivable',
        'DAT004A_11': 'Accounts Payable',
        'DAT004A_12': 'All Partners',
        'DAT004A_13': 'Total AR Open',
        'DAT004A_14': 'Total AP Open',
        'DAT004A_15': 'Overdue Amount',
        'DAT004A_16': 'Overdue Items',
        'DAT004A_17': 'AR Item List',
        'DAT004A_2': 'AP Item List',
        'DAT004A_3': 'Document No',
        'DAT004A_4': 'Partner',
        'DAT004A_5': 'Aging',
        'DAT004A_6': 'Export Aging',
        'DAT004A_7': 'Mark Paid',
        'DAT004A_8': 'No items.',
        'DAT004A_9': 'Error occurred',
        'DAT004A_18': 'Draft',
        'DAT004A_19': 'Certified'
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export interface PartnerDTO {
    id: string
    ten: string
    loai: 'KH' | 'NCC'
}
export interface ARAPItemDTO {
    soPhieu: string
    doiTac: string
    ngayPhatSinh: string
    soTien: number
    conNo: number
    quaHan: number
    trangThai: 'OPEN' | 'OVERDUE' | 'PAID'
}
export interface AgingBucketDTO {
    bucket: string
    amount: number
    count: number
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'AGING' | 'MARKING' | 'ERROR'

export const state = ref<ScreenState>('INITIAL')
export const arApType = ref<'AR' | 'AP'>('AR')
export const partnerId = ref('')
export const periodId = ref('2026-Q2')
export const showOverdueOnly = ref(false)

export const partners = ref<PartnerDTO[]>([
    {id: 'p1', ten: 'CÔNG TY TNHH A', loai: 'KH'},
    {id: 'p2', ten: 'CÔNG TY CỔ PHẦN B', loai: 'KH'},
    {id: 'p3', ten: 'CÔNG TY TNHH C', loai: 'NCC'},
    {id: 'p4', ten: 'CÔNG TY CỔ PHẦN D', loai: 'NCC'},
])
export const periods = ref(['2024-Q1', '2024-Q2', '2024-Q3', '2024-Q4', '2025-Q1', '2025-Q2', '2025-Q3', '2025-Q4', '2026-Q1', '2026-Q2'])
export const items = ref<ARAPItemDTO[]>([])
export const openStatus = ref('Có công nợ mở')
export const toastList = ref<Array<{id: number; message: string; isError: boolean}>>([])

let toastCounter = 0
export function showToast(message: string, isError = false) {
    const id = ++toastCounter
    toastList.value.push({id, message, isError})
    setTimeout(() => { toastList.value = toastList.value.filter(t => t.id !== id) }, 4000)
}

export const openAmount = computed(() => items.value.filter(i => i.trangThai !== 'PAID').reduce((s, i) => s + i.conNo, 0))
export const openCount = computed(() => items.value.filter(i => i.trangThai !== 'PAID').length)
export const overdueAmount = computed(() => items.value.filter(i => i.trangThai === 'OVERDUE').reduce((s, i) => s + i.quaHan, 0))
export const overdueCount = computed(() => items.value.filter(i => i.trangThai === 'OVERDUE').length)
export const filteredItems = computed(() => {
    if (showOverdueOnly.value) return items.value.filter(i => i.trangThai === 'OVERDUE')
    return items.value
})
export const certClass = computed(() => openStatus.value === 'Đã kết chuyển' ? 'cert--certified' : 'cert--draft')

export async function loadData() {
    state.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 400))
        items.value = [
            {soPhieu: 'HD001', doiTac: 'CÔNG TY TNHH A', ngayPhatSinh: '15/05/2026', soTien: 100000000, conNo: 100000000, quaHan: 0, trangThai: 'OPEN'},
            {soPhieu: 'HD002', doiTac: 'CÔNG TY CỔ PHẦN B', ngayPhatSinh: '10/04/2026', soTien: 150000000, conNo: 150000000, quaHan: 150000000, trangThai: 'OVERDUE'},
            {soPhieu: 'HD003', doiTac: 'CÔNG TY TNHH C', ngayPhatSinh: '20/05/2026', soTien: 80000000, conNo: 80000000, quaHan: 0, trangThai: 'OPEN'},
            {soPhieu: 'HD004', doiTac: 'CÔNG TY CỔ PHẦN D', ngayPhatSinh: '05/04/2026', soTien: 200000000, conNo: 100000000, quaHan: 100000000, trangThai: 'OVERDUE'},
        ]
        openStatus.value = 'Có công nợ mở'
        state.value = 'LOADED'
    } catch {
        state.value = 'ERROR'
        showToast('Không tải được công nợ', true)
    }
}

export function aging() {
    state.value = 'AGING'
    setTimeout(() => {
        state.value = 'LOADED'
        showToast('Đã tính aging')
    }, 400)
}

export function exportAging() {
    showToast('Đã xuất báo cáo aging')
}

export function markPaid() {
    state.value = 'MARKING'
    setTimeout(() => {
        items.value = items.value.map(i => ({...i, trangThai: 'PAID'}))
        state.value = 'LOADED'
        showToast('Đã đánh dấu đã thanh toán')
    }, 500)
}