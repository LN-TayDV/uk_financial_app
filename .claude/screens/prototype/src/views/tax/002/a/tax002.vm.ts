import {currentLang} from '@/composables/useLanguage'

/**
 * TAX002 — Tax Report
 * ViewModel — Logic & State
 */
import {ref} from 'vue'

export const i18n = {
    vi: {
        'TAX002A_1': 'TAX-002 — Báo cáo thuế',
        'TAX002A_10': 'Số tiền',
        'TAX002A_11': 'Thuế (10%)',
        'TAX002A_12': 'Báo cáo thuế',
        'TAX002A_13': 'Thu nhập ròng',
        'TAX002A_14': 'Lãi chứng khoán',
        'TAX002A_15': 'Cổ tức tiền mặt',
        'TAX002A_16': 'Tổng cộng',
        'TAX002A_17': 'Chi tiết lô chứng khoán',
        'TAX002A_18': 'Mã',
        'TAX002A_19': 'Ngày mua',
        'TAX002A_2': 'Thuế TNCN phải nộp',
        'TAX002A_20': 'Giá mua',
        'TAX002A_21': 'Ngày bán',
        'TAX002A_22': 'Giá bán',
        'TAX002A_23': '2026',
        'TAX002A_24': 'Lãi/Lỗ',
        'TAX002A_25': 'Thuế',
        'TAX002A_26': 'Trạng thái',
        'TAX002A_27': 'Đã nộp',
        'TAX002A_28': 'Không chịu thuế',
        'TAX002A_29': 'Cổ tức',
        'TAX002A_3': '10% thu nhập',
        'TAX002A_30': 'Ngày thanh toán',
        'TAX002A_31': 'Số cổ phần',
        'TAX002A_32': 'Cổ tức/cổ phần',
        'TAX002A_33': 'Tổng cổ tức',
        'TAX002A_34': '2025',
        'TAX002A_35': 'Thuế',
        'TAX002A_36': 'Thực nhận',
        'TAX002A_37': 'Đang tải...',
        'TAX002A_38': 'Đã xảy ra lỗi',
        'TAX002A_39': 'Không có dữ liệu',
        'TAX002A_4': 'Thu nhập ròng',
        'TAX002A_40': '2024',
        'TAX002A_41': 'Xuất Excel',
        'TAX002A_42': 'Xuất PDF',
        'TAX002A_43': 'Tổng thu nhập',
        'TAX002A_44': '5 giao dịch',
        'TAX002A_5': 'Sau thuế',
        'TAX002A_6': 'Thuế đã nộp',
        'TAX002A_7': 'Còn phải nộp',
        'TAX002A_8': 'Tổng hợp thu nhập',
        'TAX002A_9': 'Loại thu nhập'
    },
    en: {
        'TAX002A_1': 'TAX-002 — Tax Report',
        'TAX002A_10': 'Amount',
        'TAX002A_11': 'Tax (10%)',
        'TAX002A_12': 'Tax Report',
        'TAX002A_13': 'Net Income',
        'TAX002A_14': 'Securities Gain',
        'TAX002A_15': 'Cash Dividend',
        'TAX002A_16': 'Total',
        'TAX002A_17': 'Security Lot Details',
        'TAX002A_18': 'Code',
        'TAX002A_19': 'Buy Date',
        'TAX002A_2': 'PIT Payable',
        'TAX002A_20': 'Buy Price',
        'TAX002A_21': 'Sell Date',
        'TAX002A_22': 'Sell Price',
        'TAX002A_23': '2026',
        'TAX002A_24': 'Gain/Loss',
        'TAX002A_25': 'Tax',
        'TAX002A_26': 'Status',
        'TAX002A_27': 'Paid',
        'TAX002A_28': 'Tax Exempt',
        'TAX002A_29': 'Dividend',
        'TAX002A_3': '10% of income',
        'TAX002A_30': 'Payment Date',
        'TAX002A_31': 'Shares',
        'TAX002A_32': 'Dividend/Share',
        'TAX002A_33': 'Total Dividend',
        'TAX002A_34': '2025',
        'TAX002A_35': 'Tax',
        'TAX002A_36': 'Net Received',
        'TAX002A_37': 'Loading...',
        'TAX002A_38': 'Error occurred',
        'TAX002A_39': 'No data',
        'TAX002A_4': 'Net Income',
        'TAX002A_40': '2024',
        'TAX002A_41': 'Export Excel',
        'TAX002A_42': 'Export PDF',
        'TAX002A_43': 'Total Income',
        'TAX002A_44': '5 transactions',
        'TAX002A_5': 'After Tax',
        'TAX002A_6': 'Tax Paid',
        'TAX002A_7': 'Remaining',
        'TAX002A_8': 'Income Summary',
        'TAX002A_9': 'Income Type'
    }
}


export function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

export const years = ref(['2026', '2025', '2024'])
export const selectedYear = ref('2026')

export const incomeSummary = ref([
    {type: 'Lãi chứng khoán', grossAmount: 15000000, taxRate: 0.1, taxAmount: 1500000, netAmount: 13500000},
    {type: 'Cổ tức tiền mặt', grossAmount: 8500000, taxRate: 0.05, taxAmount: 425000, netAmount: 8075000}
])

export const lotDetails = ref([
    {
        symbol: 'FPT',
        buyDate: '2025-01-15',
        buyPrice: 125000,
        sellDate: '2026-03-20',
        sellPrice: 136400,
        gainLoss: 11400000,
        tax: 1140000,
        status: 'Đã nộp'
    },
    {
        symbol: 'HPG',
        buyDate: '2025-06-10',
        buyPrice: 25000,
        sellDate: '2026-02-15',
        sellPrice: 27450,
        gainLoss: 4900000,
        tax: 490000,
        status: 'Đã nộp'
    },
    {
        symbol: 'SSI',
        buyDate: '2026-07-05',
        buyPrice: 28000,
        sellDate: '2026-09-10',
        sellPrice: 31200,
        gainLoss: 9600000,
        tax: 960000,
        status: 'Đã nộp'
    }
])

export const dividends = ref([
    {
        symbol: 'VCB',
        recordDate: '2026-08-15',
        shares: 200,
        dividendPerShare: 2500,
        totalDividend: 500000,
        tax: 25000,
        netReceived: 475000
    },
    {
        symbol: 'VNM',
        recordDate: '2026-06-20',
        shares: 500,
        dividendPerShare: 5000,
        totalDividend: 2500000,
        tax: 250000,
        netReceived: 2250000
    }
])

export const loading = ref(false)

export async function loadData() {
    loading.value = true
    await new Promise(r => setTimeout(r, 300))
    loading.value = false
}

export function selectYear(year: string) {
    selectedYear.value = year
    loadData()
}

export function exportExcel() {
    const data = lotDetails.value
    const headers = ['Mã', 'Ngày mua', 'Giá mua', 'Ngày bán', 'Giá bán', 'Lãi/Lỗ', 'Thuế', 'Trạng thái']
    const rows = data.map(l => [
        l.symbol,
        l.buyDate,
        String(l.buyPrice),
        l.sellDate,
        String(l.sellPrice),
        String(l.gainLoss),
        String(l.tax),
        l.status
    ])
    const csv = [headers.join(','), ...rows.map(r => r.join(','))].join('\n')
    const blob = new Blob([csv], {type: 'text/csv;charset=utf-8'})
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `bao-cao-thue-${selectedYear.value}.csv`
    a.click()
    URL.revokeObjectURL(url)
    alert('Xuất Excel báo cáo thuế thành công')
}

export function exportPDF() {
    alert('Xuất PDF báo cáo thuế năm ' + selectedYear.value + ' (chức năng export PDF sẽ được triển khai trong phiên bản đầy đủ)')
}

export function fmtMoney(v: number): string {
    if (v >= 1e6) return (v / 1e6).toFixed(1) + ' tr'
    if (v >= 1e3) return (v / 1e3).toFixed(0) + ' K'
    return v.toLocaleString('vi-VN')
}

export const totalGrossIncome = ref(23500000)
export const totalTaxPayable = ref(2025000)
export const totalTaxPaid = ref(1950000)
export const remainingTax = ref(75000)


