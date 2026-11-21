import {currentLang} from '@/composables/useLanguage'

/**
 * TAX001 — Tax Management
 * ViewModel — Logic & State
 */
import {ref} from 'vue'

export const i18n = {
    vi: {
        'TAX001A_1': 'TAX-001 — Quản lý thuế',
        'TAX001A_10': 'Lãi/Lỗ',
        'TAX001A_11': 'Kỳ hạn',
        'TAX001A_12': 'Quản lý thuế',
        'TAX001A_13': 'Wash',
        'TAX001A_14': 'Dài hạn',
        'TAX001A_15': 'Ngắn hạn',
        'TAX001A_16': 'Chưa',
        'TAX001A_17': 'Đang tải...',
        'TAX001A_18': 'Đã xảy ra lỗi',
        'TAX001A_19': 'Không có dữ liệu',
        'TAX001A_2': 'Harvesting',
        'TAX001A_20': 'Lưu',
        'TAX001A_21': 'Hủy',
        'TAX001A_22': 'Xóa',
        'TAX001A_23': 'Xuất Excel',
        'TAX001A_24': 'Sửa',
        'TAX001A_25': 'Thêm',
        'TAX001A_26': 'Làm mới',
        'TAX001A_27': 'Tìm kiếm',
        'TAX001A_28': 'Lọc',
        'TAX001A_29': 'Xác nhận',
        'TAX001A_3': 'Báo cáo',
        'TAX001A_30': 'Thành công',
        'TAX001A_31': 'Bắt buộc',
        'TAX001A_32': 'Không hợp lệ',
        'TAX001A_33': 'Tạo báo cáo',
        'TAX001A_34': 'Tạo báo cáo',
        'TAX001A_35': 'Harvest',
        'TAX001A_36': 'Thuế phải nộp',
        'TAX001A_37': 'Đã thực hiện',
        'TAX001A_38': 'Chưa thực hiện',
        'TAX001A_39': 'Tax Lots',
        'TAX001A_4': 'Tax Lots',
        'TAX001A_40': 'Wash Sales',
        'TAX001A_5': '5 lots',
        'TAX001A_6': 'Mã',
        'TAX001A_7': 'Số lượng',
        'TAX001A_8': 'Giá mua',
        'TAX001A_9': 'Thị trường'
    },
    en: {
        'TAX001A_1': 'TAX-001 — Tax Management',
        'TAX001A_10': 'Gain/Loss',
        'TAX001A_11': 'Term',
        'TAX001A_12': 'Tax Management',
        'TAX001A_13': 'Wash',
        'TAX001A_14': 'Long-term',
        'TAX001A_15': 'Short-term',
        'TAX001A_16': 'None',
        'TAX001A_17': 'Loading...',
        'TAX001A_18': 'Error occurred',
        'TAX001A_19': 'No data',
        'TAX001A_2': 'Harvesting',
        'TAX001A_20': 'Save',
        'TAX001A_21': 'Cancel',
        'TAX001A_22': 'Delete',
        'TAX001A_23': 'Export Excel',
        'TAX001A_24': 'Edit',
        'TAX001A_25': 'Add',
        'TAX001A_26': 'Refresh',
        'TAX001A_27': 'Search',
        'TAX001A_28': 'Filter',
        'TAX001A_29': 'Confirm',
        'TAX001A_3': 'Report',
        'TAX001A_30': 'Success',
        'TAX001A_31': 'Required',
        'TAX001A_32': 'Invalid',
        'TAX001A_33': 'Create Report',
        'TAX001A_34': 'Create Report',
        'TAX001A_35': 'Harvest',
        'TAX001A_36': 'Tax Payable',
        'TAX001A_37': 'Completed',
        'TAX001A_38': 'Pending',
        'TAX001A_39': 'Tax Lots',
        'TAX001A_4': 'Tax Lots',
        'TAX001A_40': 'Wash Sales',
        'TAX001A_5': '5 lots',
        'TAX001A_6': 'Symbol',
        'TAX001A_7': 'Quantity',
        'TAX001A_8': 'Buy Price',
        'TAX001A_9': 'Market'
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


