import {currentLang} from '@/composables/useLanguage'

/**
 * DAT003 — Cash & Bank Statement
 * ViewModel — Logic & State
 */
import {ref} from 'vue'

export const i18n = {
    vi: {
        'DAT003_1': 'DAT-003 — Tiền mặt & Sao kê',
        'DAT003_2': 'Tiền mặt & Sao kê Ngân hàng',
        'DAT003_3': 'asOf:',
        'DAT003_4': 'Import CSV',
        'DAT003_5': 'Feed NH',
        'DAT003_6': 'Publish nháp',
        'DAT003_7': 'Tổng khả dụng',
        'DAT003_8': 'Lệch BCTC',
        'DAT003_9': 'Số tài khoản',
        'DAT003_10': 'Danh sách TK',
        'DAT003_11': 'Giao dịch',
        'DAT003_12': 'Lịch sử import',
        'DAT003_13': 'Tài khoản ngân hàng',
        'DAT003_14': 'Ngân hàng',
        'DAT003_15': 'Số tài khoản',
        'DAT003_16': 'Số dư',
        'DAT003_17': 'asOf',
        'DAT003_18': 'Nguồn',
        'DAT003_19': 'Trạng thái',
        'DAT003_20': 'Vietcombank',
        'DAT003_21': 'Feed',
        'DAT003_22': 'OK',
        'DAT003_23': 'VietinBank',
        'DAT003_24': 'Import',
        'DAT003_25': 'Quỹ tiền mặt',
        'DAT003_26': 'Manual',
        'DAT003_27': 'Stale',
        'DAT003_28': 'Đang tải...',
        'DAT003_29': 'Đã xảy ra lỗi',
        'DAT003_30': 'Không có dữ liệu',
        'DAT003_31': 'Lưu',
        'DAT003_32': 'Hủy',
        'DAT003_33': 'Xóa',
        'DAT003_34': 'Sửa',
        'DAT003_35': 'Thêm',
        'DAT003_36': 'Xuất Excel',
        'DAT003_37': 'Làm mới',
        'DAT003_38': 'Tìm kiếm',
        'DAT003_39': 'Lọc',
        'DAT003_40': 'Xác nhận',
        'DAT003_41': 'Thành công',
        'DAT003_42': 'Bắt buộc',
        'DAT003_43': 'Không hợp lệ'
    },
    en: {
        'DAT003_1': 'DAT-003 — Cash & Bank Statement',
        'DAT003_2': 'Cash & Bank Statement',
        'DAT003_3': 'asOf:',
        'DAT003_4': 'Import CSV',
        'DAT003_5': 'Bank Feed',
        'DAT003_6': 'Publish Draft',
        'DAT003_7': 'Total Available',
        'DAT003_8': 'BCTC Variance',
        'DAT003_9': 'Account Count',
        'DAT003_10': 'Accounts List',
        'DAT003_11': 'Transactions',
        'DAT003_12': 'Import History',
        'DAT003_13': 'Bank Account',
        'DAT003_14': 'Bank',
        'DAT003_15': 'Account Number',
        'DAT003_16': 'Balance',
        'DAT003_17': 'asOf',
        'DAT003_18': 'Source',
        'DAT003_19': 'Status',
        'DAT003_20': 'Vietcombank',
        'DAT003_21': 'Feed',
        'DAT003_22': 'OK',
        'DAT003_23': 'VietinBank',
        'DAT003_24': 'Import',
        'DAT003_25': 'Cash Fund',
        'DAT003_26': 'Manual',
        'DAT003_27': 'Stale',
        'DAT003_28': 'Loading...',
        'DAT003_29': 'Error occurred',
        'DAT003_30': 'No data',
        'DAT003_31': 'Save',
        'DAT003_32': 'Cancel',
        'DAT003_33': 'Delete',
        'DAT003_34': 'Edit',
        'DAT003_35': 'Add',
        'DAT003_36': 'Export Excel',
        'DAT003_37': 'Refresh',
        'DAT003_38': 'Search',
        'DAT003_39': 'Filter',
        'DAT003_40': 'Confirm',
        'DAT003_41': 'Success',
        'DAT003_42': 'Required',
        'DAT003_43': 'Invalid'
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export interface BankAccount {
    id: string
    bank: string
    accountNumber: string
    balance: number
    asOf: string
    source: 'feed' | 'import' | 'manual'
    status: 'ok' | 'stale' | 'error'
}

export interface Transaction {
    date: string
    description: string
    amount: number
    type: 'debit' | 'credit'
    accountId: string
}

export const accounts = ref<BankAccount[]>([
    {
        id: '1',
        bank: 'Vietcombank',
        accountNumber: '1234567890',
        balance: 45200000000,
        asOf: '2026-09-19',
        source: 'feed',
        status: 'ok'
    },
    {
        id: '2',
        bank: 'VietinBank',
        accountNumber: '9876543210',
        balance: 12500000000,
        asOf: '2026-09-18',
        source: 'feed',
        status: 'ok'
    },
    {
        id: '3',
        bank: 'BIDV',
        accountNumber: '5678901234',
        balance: 8500000000,
        asOf: '2026-09-15',
        source: 'import',
        status: 'stale'
    },
    {
        id: '4',
        bank: 'Quỹ tiền mặt',
        accountNumber: 'CASH-001',
        balance: 3200000000,
        asOf: '2026-09-19',
        source: 'manual',
        status: 'ok'
    }
])

export const transactions = ref<Transaction[]>([
    {date: '2026-09-19', description: 'Chuyển khoản từ VCB', amount: 5000000000, type: 'credit', accountId: '1'},
    {date: '2026-09-18', description: 'Thanh toán NCC', amount: -150000000, type: 'debit', accountId: '1'},
    {date: '2026-09-17', description: 'Thu tiền bán hàng', amount: 280000000, type: 'credit', accountId: '2'}
])

export const loading = ref(false)
export const activeTab = ref<'accounts' | 'transactions' | 'history'>('accounts')

export async function loadData() {
    loading.value = true
    await new Promise(r => setTimeout(r, 300))
    loading.value = false
}

export function setTab(tab: 'accounts' | 'transactions' | 'history') {
    activeTab.value = tab
}

export function importCSV() {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = '.csv'
    input.onchange = (e: any) => {
        const file = e.target.files?.[0]
        if (!file) return
        const reader = new FileReader()
        reader.onload = () => {
            const text = reader.result as string
            const lines = text.split('\n').filter(l => l.trim())
            if (lines.length < 2) {
                alert('File CSV trống hoặc không hợp lệ')
                return
            }
            alert(`Đã import ${lines.length - 1} dòng từ ${file.name}`)
            loadData()
        }
        reader.readAsText(file)
    }
    input.click()
}

export function refreshBankFeed() {
    loading.value = true
    setTimeout(() => {
        loading.value = false
        alert('Đã làm mới feed ngân hàng')
    }, 500)
}

export function publishDraft() {
    alert('Đã publish nháp tiền mặt & sao kê')
}

export function fmtMoney(v: number): string {
    const abs = Math.abs(v)
    const sign = v < 0 ? '-' : ''
    if (abs >= 1e9) return sign + (abs / 1e9).toFixed(2) + ' tỷ'
    if (abs >= 1e6) return sign + (abs / 1e6).toFixed(1) + ' tr'
    return sign + abs.toLocaleString('vi-VN')
}

export const totalAvailable = ref(69400000000)
export const bctcVariance = ref(125000000)


