import {currentLang} from '@/composables/useLanguage'
import {computed, ref} from 'vue'

/**
 * DAT-003 — Bank (NH)
 * Child of DAT-001. Ngân hàng data sources & giao dịch đối Soares.
 *
 * Traceability:
 * - DTOs: BankDTO, AccountDTO, TxnDTO, SyncStatusDTO
 * - States: INITIAL, LOADING, LOADED, SYNCING, RECONCILING, ERROR
 * - I18N: DAT003_1..18 (vi/en parity)
 */

export const i18n = {
    vi: {
        'DAT003A_1': 'Dữ liệu ngân hàng',
        'DAT003A_10': 'Đã xảy ra lỗi',
        'DAT003A_11': 'Số dư',
        'DAT003A_12': 'Số giao dịch',
        'DAT003A_13': 'Chưa đối Soares',
        'DAT003A_14': 'Danh sách giao dịch',
        'DAT003A_15': 'Ngày',
        'DAT003A_16': 'Mã giao dịch',
        'DAT003A_17': 'Diễn giải',
        'DAT003A_18': 'Số dư tài khoản',
        'DAT003A_2': 'Phát sinh',
        'DAT003A_3': 'Trạng thái',
        'DAT003A_4': 'Nguồn',
        'DAT003A_5': 'Đã đối Soares',
        'DAT003A_6': 'Đồng bộ ngân hàng',
        'DAT003A_7': 'Đối Soares',
        'DAT003A_8': 'Tải bản sao kê',
        'DAT003A_9': 'Không có giao dịch.'
    },
    en: {
        'DAT003A_1': 'Bank Data',
        'DAT003A_10': 'Error occurred',
        'DAT003A_11': 'Balance',
        'DAT003A_12': 'Transaction Count',
        'DAT003A_13': 'Unmatched',
        'DAT003A_14': 'Transaction List',
        'DAT003A_15': 'Date',
        'DAT003A_16': 'Transaction ID',
        'DAT003A_17': 'Description',
        'DAT003A_18': 'Account Balance',
        'DAT003A_2': 'Movement',
        'DAT003A_3': 'Status',
        'DAT003A_4': 'Source',
        'DAT003A_5': 'Matched',
        'DAT003A_6': 'Sync Bank',
        'DAT003A_7': 'Reconcile',
        'DAT003A_8': 'Download Statement',
        'DAT003A_9': 'No transactions.'
    }
}

export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export interface BankDTO {
    id: string
    name: string
    code: string
}
export interface AccountDTO {
    id: string
    soTK: string
    tenTK: string
    bankId: string
}
export interface TxnDTO {
    maGD: string
    ngay: string
    dienGiai: string
    soDuTK: number | null
    phatSinh: number | null
    trangThai: 'MATCHED' | 'UNMATCHED'
    nguon: string
}
export interface SyncStatusDTO {
    bankId: string
    lastSyncAt: string | null
    status: 'SYNCED' | 'PENDING' | 'ERROR'
}

export type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'SYNCING' | 'RECONCILING' | 'ERROR'

export const state = ref<ScreenState>('INITIAL')
export const bankId = ref('VCB')
export const accountId = ref('')
export const periodId = ref('2026-Q2')
export const showOnlyUnmatched = ref(false)

export const banks = ref<BankDTO[]>([
    {id: 'VCB', name: 'Vietcombank', code: 'VCB'},
    {id: 'BIDV', name: 'BIDV', code: 'BIDV'},
    {id: 'TCB', name: 'Techcombank', code: 'TCB'},
    {id: 'MB', name: 'MB Bank', code: 'MB'},
])
export const accounts = ref<AccountDTO[]>([
    {id: 'acc1', soTK: '1234567890', tenTK: 'Tài khoản doanh nghiệp', bankId: 'VCB'},
    {id: 'acc2', soTK: '0987654321', tenTK: 'Tài khoản tiền gửi', bankId: 'VCB'},
])
export const periods = ref(['2024-Q1', '2024-Q2', '2024-Q3', '2024-Q4', '2025-Q1', '2025-Q2', '2025-Q3', '2025-Q4', '2026-Q1', '2026-Q2'])
export const txns = ref<TxnDTO[]>([])
export const syncStatus = ref('Đang đồng bộ')
export const toastList = ref<Array<{id: number; message: string; isError: boolean}>>([])

let toastCounter = 0
export function showToast(message: string, isError = false) {
    const id = ++toastCounter
    toastList.value.push({id, message, isError})
    setTimeout(() => { toastList.value = toastList.value.filter(t => t.id !== id) }, 4000)
}

export const balance = computed(() => {
    const acc = accounts.value.find(a => a.id === accountId.value)
    return acc ? 4500000000 : 0
})
export const txnCount = computed(() => txns.value.length)
export const unmatchedCount = computed(() => txns.value.filter(t => t.trangThai === 'UNMATCHED').length)
export const filteredTxns = computed(() => {
    if (showOnlyUnmatched.value) return txns.value.filter(t => t.trangThai === 'UNMATCHED')
    return txns.value
})
export const certClass = computed(() => syncStatus.value === 'Đã đồng bộ' ? 'cert--certified' : 'cert--draft')

export async function loadData() {
    state.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 400))
        txns.value = [
            {maGD: 'GD001', ngay: '01/06/2026', dienGiai: 'Chuyển khoản từ KH A', soDuTK: 4500000000, phatSinh: 500000000, trangThai: 'MATCHED', nguon: 'NH'},
            {maGD: 'GD002', ngay: '02/06/2026', dienGiai: 'Thanh toán nhà cung cấp B', soDuTK: 4000000000, phatSinh: -500000000, trangThai: 'UNMATCHED', nguon: 'NH'},
            {maGD: 'GD003', ngay: '03/06/2026', dienGiai: 'Nộp tiền mặt', soDuTK: 4200000000, phatSinh: 200000000, trangThai: 'MATCHED', nguon: 'NH'},
            {maGD: 'GD004', ngay: '04/06/2026', dienGiai: 'Chuyển nội bộ', soDuTK: 4200000000, phatSinh: 0, trangThai: 'UNMATCHED', nguon: 'NH'},
        ]
        syncStatus.value = 'Đã đồng bộ'
        state.value = 'LOADED'
    } catch {
        state.value = 'ERROR'
        showToast('Không tải được dữ liệu ngân hàng', true)
    }
}

export async function syncBank() {
    state.value = 'SYNCING'
    try {
        await new Promise(r => setTimeout(r, 600))
        syncStatus.value = 'Đã đồng bộ'
        state.value = 'LOADED'
        showToast('Đã đồng bộ ngân hàng')
    } catch {
        state.value = 'ERROR'
        showToast('Đồng bộ thất bại', true)
    }
}

export function reconcile() {
    showToast('Đang đối Soares giao dịch...')
}

export function downloadStatement() {
    showToast('Đã tải bản sao kê')
}