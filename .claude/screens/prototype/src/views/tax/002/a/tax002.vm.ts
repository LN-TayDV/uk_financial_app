import {currentLang} from '@/composables/useLanguage'

/**
 * TAX002 — Tax Report
 * ViewModel — Logic & State
 */
import {ref} from 'vue'

export const i18n = {
    vi: {
        'TAX002_1': 'TAX-002 — Báo cáo thuế',
        'TAX002_2': 'Báo cáo thuế',
        'TAX002_3': '2026',
        'TAX002_4': '2025',
        'TAX002_5': '2024',
        'TAX002_6': 'Xuất Excel',
        'TAX002_7': 'Xuất PDF',
        'TAX002_8': 'Tổng thu nhập',
        'TAX002_9': '5 giao dịch',
        'TAX002_10': 'Thuế TNCN phải nộp',
        'TAX002_11': '10% thu nhập',
        'TAX002_12': 'Thu nhập ròng',
        'TAX002_13': 'Sau thuế',
        'TAX002_14': 'Thuế đã nộp',
        'TAX002_15': 'Còn phải nộp',
        'TAX002_16': 'Tổng hợp thu nhập',
        'TAX002_17': 'Loại thu nhập',
        'TAX002_18': 'Số tiền',
        'TAX002_19': 'Thuế (10%)',
        'TAX002_20': 'Thu nhập ròng',
        'TAX002_21': 'Lãi chứng khoán',
        'TAX002_22': 'Cổ tức tiền mặt',
        'TAX002_23': 'Tổng cộng',
        'TAX002_24': 'Chi tiết lô chứng khoán',
        'TAX002_25': 'Mã',
        'TAX002_26': 'Ngày mua',
        'TAX002_27': 'Giá mua',
        'TAX002_28': 'Ngày bán',
        'TAX002_29': 'Giá bán',
        'TAX002_30': 'Lãi/Lỗ',
        'TAX002_31': 'Thuế',
        'TAX002_32': 'Trạng thái',
        'TAX002_33': 'Đã nộp',
        'TAX002_34': 'Không chịu thuế',
        'TAX002_35': 'Cổ tức',
        'TAX002_36': 'Ngày thanh toán',
        'TAX002_37': 'Số cổ phần',
        'TAX002_38': 'Cổ tức/cổ phần',
        'TAX002_39': 'Tổng cổ tức',
        'TAX002_40': 'Thuế',
        'TAX002_41': 'Thực nhận',
        'TAX002_42': 'Đang tải...',
        'TAX002_43': 'Đã xảy ra lỗi',
        'TAX002_44': 'Không có dữ liệu'
    },
    en: {
        'TAX002_1': 'TAX-002 — Tax Report',
        'TAX002_2': 'Tax Report',
        'TAX002_3': '2026',
        'TAX002_4': '2025',
        'TAX002_5': '2024',
        'TAX002_6': 'Export Excel',
        'TAX002_7': 'Export PDF',
        'TAX002_8': 'Total Income',
        'TAX002_9': '5 transactions',
        'TAX002_10': 'PIT Payable',
        'TAX002_11': '10% of income',
        'TAX002_12': 'Net Income',
        'TAX002_13': 'After Tax',
        'TAX002_14': 'Tax Paid',
        'TAX002_15': 'Remaining',
        'TAX002_16': 'Income Summary',
        'TAX002_17': 'Income Type',
        'TAX002_18': 'Amount',
        'TAX002_19': 'Tax (10%)',
        'TAX002_20': 'Net Income',
        'TAX002_21': 'Securities Gain',
        'TAX002_22': 'Cash Dividend',
        'TAX002_23': 'Total',
        'TAX002_24': 'Security Lot Details',
        'TAX002_25': 'Code',
        'TAX002_26': 'Buy Date',
        'TAX002_27': 'Buy Price',
        'TAX002_28': 'Sell Date',
        'TAX002_29': 'Sell Price',
        'TAX002_30': 'Gain/Loss',
        'TAX002_31': 'Tax',
        'TAX002_32': 'Status',
        'TAX002_33': 'Paid',
        'TAX002_34': 'Tax Exempt',
        'TAX002_35': 'Dividend',
        'TAX002_36': 'Payment Date',
        'TAX002_37': 'Shares',
        'TAX002_38': 'Dividend/Share',
        'TAX002_39': 'Total Dividend',
        'TAX002_40': 'Tax',
        'TAX002_41': 'Net Received',
        'TAX002_42': 'Loading...',
        'TAX002_43': 'Error occurred',
        'TAX002_44': 'No data'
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


