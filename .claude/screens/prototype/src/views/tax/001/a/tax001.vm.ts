import {currentLang} from '@/composables/useLanguage'

/**
 * TAX001 — Tax Management
 * ViewModel — Logic & State
 */
import {ref} from 'vue'

export const i18n = {
    vi: {
        'TAX001_1': 'TAX-001 — Quản lý thuế',
        'TAX001_2': 'Quản lý thuế',
        'TAX001_3': 'Xuất Excel',
        'TAX001_4': 'Tạo báo cáo',
        'TAX001_5': 'Thuế phải nộp',
        'TAX001_6': 'Đã thực hiện',
        'TAX001_7': 'Chưa thực hiện',
        'TAX001_8': 'Tax Lots',
        'TAX001_9': 'Wash Sales',
        'TAX001_10': 'Harvesting',
        'TAX001_11': 'Báo cáo',
        'TAX001_12': 'Tax Lots',
        'TAX001_13': '5 lots',
        'TAX001_14': 'Mã',
        'TAX001_15': 'Số lượng',
        'TAX001_16': 'Giá mua',
        'TAX001_17': 'Thị trường',
        'TAX001_18': 'Lãi/Lỗ',
        'TAX001_19': 'Kỳ hạn',
        'TAX001_20': 'Wash',
        'TAX001_21': 'Dài hạn',
        'TAX001_22': 'Ngắn hạn',
        'TAX001_23': 'Chưa',
        'TAX001_24': 'Đang tải...',
        'TAX001_25': 'Đã xảy ra lỗi',
        'TAX001_26': 'Không có dữ liệu',
        'TAX001_27': 'Lưu',
        'TAX001_28': 'Hủy',
        'TAX001_29': 'Xóa',
        'TAX001_30': 'Sửa',
        'TAX001_31': 'Thêm',
        'TAX001_32': 'Làm mới',
        'TAX001_33': 'Tìm kiếm',
        'TAX001_34': 'Lọc',
        'TAX001_35': 'Xác nhận',
        'TAX001_36': 'Thành công',
        'TAX001_37': 'Bắt buộc',
        'TAX001_38': 'Không hợp lệ',
        'TAX001_39': 'Tạo báo cáo',
        'TAX001_40': 'Harvest'
    },
    en: {
        'TAX001_1': 'TAX-001 — Tax Management',
        'TAX001_2': 'Tax Management',
        'TAX001_3': 'Export Excel',
        'TAX001_4': 'Create Report',
        'TAX001_5': 'Tax Payable',
        'TAX001_6': 'Completed',
        'TAX001_7': 'Pending',
        'TAX001_8': 'Tax Lots',
        'TAX001_9': 'Wash Sales',
        'TAX001_10': 'Harvesting',
        'TAX001_11': 'Report',
        'TAX001_12': 'Tax Lots',
        'TAX001_13': '5 lots',
        'TAX001_14': 'Symbol',
        'TAX001_15': 'Quantity',
        'TAX001_16': 'Buy Price',
        'TAX001_17': 'Market',
        'TAX001_18': 'Gain/Loss',
        'TAX001_19': 'Term',
        'TAX001_20': 'Wash',
        'TAX001_21': 'Long-term',
        'TAX001_22': 'Short-term',
        'TAX001_23': 'None',
        'TAX001_24': 'Loading...',
        'TAX001_25': 'Error occurred',
        'TAX001_26': 'No data',
        'TAX001_27': 'Save',
        'TAX001_28': 'Cancel',
        'TAX001_29': 'Delete',
        'TAX001_30': 'Edit',
        'TAX001_31': 'Add',
        'TAX001_32': 'Refresh',
        'TAX001_33': 'Search',
        'TAX001_34': 'Filter',
        'TAX001_35': 'Confirm',
        'TAX001_36': 'Success',
        'TAX001_37': 'Required',
        'TAX001_38': 'Invalid',
        'TAX001_39': 'Create Report',
        'TAX001_40': 'Harvest'
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export interface TaxLot {
    id: string
    symbol: string
    quantity: number
    buyDate: string
    buyPrice: number
    market: string
    gainLoss: number
    term: 'long' | 'short'
    wash: boolean
    status: 'pending' | 'completed'
}

export const taxLots = ref<TaxLot[]>([
    {
        id: '1',
        symbol: 'FPT',
        quantity: 1000,
        buyDate: '2025-01-15',
        buyPrice: 125000,
        market: 'HOSE',
        gainLoss: 11400000,
        term: 'long',
        wash: false,
        status: 'pending'
    },
    {
        id: '2',
        symbol: 'VNM',
        quantity: 500,
        buyDate: '2026-03-20',
        buyPrice: 65000,
        market: 'HOSE',
        gainLoss: -650000,
        term: 'short',
        wash: false,
        status: 'pending'
    },
    {
        id: '3',
        symbol: 'HPG',
        quantity: 2000,
        buyDate: '2025-06-10',
        buyPrice: 25000,
        market: 'HOSE',
        gainLoss: 4900000,
        term: 'long',
        wash: true,
        status: 'completed'
    },
    {
        id: '4',
        symbol: 'SSI',
        quantity: 3000,
        buyDate: '2026-07-05',
        buyPrice: 28000,
        market: 'HOSE',
        gainLoss: 9600000,
        term: 'short',
        wash: false,
        status: 'pending'
    },
    {
        id: '5',
        symbol: 'VCB',
        quantity: 200,
        buyDate: '2025-02-28',
        buyPrice: 82000,
        market: 'HOSE',
        gainLoss: 1500000,
        term: 'long',
        wash: false,
        status: 'completed'
    }
])

export const loading = ref(false)
export const activeTab = ref<'lots' | 'wash' | 'harvest'>('lots')

export async function loadData() {
    loading.value = true
    await new Promise(r => setTimeout(r, 300))
    loading.value = false
}

export function setTab(tab: 'lots' | 'wash' | 'harvest') {
    activeTab.value = tab
}

export function exportExcel() {
    const data = taxLots.value
    const headers = ['Mã', 'Số lượng', 'Ngày mua', 'Giá mua', 'Sàn', 'Lãi/Lỗ', 'Kỳ hạn', 'Wash Sale', 'Trạng thái']
    const rows = data.map(l => [
        l.symbol,
        String(l.quantity),
        l.buyDate,
        String(l.buyPrice),
        l.market,
        String(l.gainLoss),
        l.term,
        l.wash ? 'Có' : 'Không',
        l.status
    ])
    const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n')
    const blob = new Blob([csv], {type: 'text/csv;charset=utf-8'})
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `bao-cao-thue-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
    alert('Xuất báo cáo thuế thành công')
}

export function createReport() {
    const pending = taxLots.value.filter(l => l.status === 'pending').length
    const completed = taxLots.value.filter(l => l.status === 'completed').length
    alert(`Báo cáo thuế:\n- Tổng lots: ${taxLots.value.length}\n- Chưa xử lý: ${pending}\n- Đã xử lý: ${completed}\n- Tổng thuế phải nộp: ${fmtMoney(totalTaxPayable.value)}`)
}

export function harvest() {
    const harvestable = taxLots.value.filter(l => l.status === 'pending' && l.gainLoss < 0)
    if (harvestable.length === 0) {
        alert('Không có lot nào để harvest (tax-loss harvesting)')
        return
    }
    alert(`Đã harvest ${harvestable.length} lot:\n${harvestable.map(l => l.symbol).join(', ')}`)
    loadData()
}

export const totalTaxPayable = ref(3450000)
export const completedLots = ref(2)
export const pendingLots = ref(3)

export function fmtMoney(v: number): string {
    const abs = Math.abs(v)
    const sign = v < 0 ? '-' : ''
    if (abs >= 1e9) return sign + (abs / 1e9).toFixed(2) + ' tỷ'
    if (abs >= 1e6) return sign + (abs / 1e6).toFixed(1) + ' tr'
    return sign + abs.toLocaleString('vi-VN')
}


