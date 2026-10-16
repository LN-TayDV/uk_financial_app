import {currentLang} from '@/composables/useLanguage'

/**
 * APA001 - Accounts Receivable & Aging
 * ViewModel
 */
import {ref} from 'vue'

export const i18n = {
    vi: {
        APA001_1: 'Phải thu & Tuổi nợ',
        APA001_5: 'Tổng phải thu',
        APA001_7: 'Kỳ thu tiền BQ',
        APA001_8: 'Chu kỳ tiền mặt',
        APA001_9: 'tỷ VND',
        APA001_10: '%',
        APA001_11: 'ngày',
        APA001_12: 'Tất cả',
        APA001_13: 'Trong hạn',
        APA001_17: '>90 ngày',
        APA001_18: 'Khách hàng',
        APA001_19: 'Hóa đơn',
        APA001_20: 'Ngày phát hành',
        APA001_21: 'Hạn thanh toán',
        APA001_22: 'Còn nợ',
        APA001_23: 'Quá hạn',
        APA001_24: 'Nhóm tuổi nợ',
        APA001_26: 'Kỳ',
        APA001_27: 'DSO',
        APA001_28: 'Δ',
        APA001_29: 'YoY',
        APA001_30: 'Đã chứng thực',
        APA001_31: 'Xuất Excel',
        APA001_32: 'Lọc quá hạn',
        APA001_33: 'Mở nguồn dữ liệu',
        APA001_35: 'Đang tải dữ liệu phải thu...',
        APA001_36: 'Không thể tải dữ liệu. Thử lại.',
        APA001_37: 'Chưa nạp phải thu mở.',
        APA001_38: 'Trong hạn',
        APA001_39: '1–30 ngày',
        APA001_40: '31–60 ngày',
        APA001_41: '61–90 ngày',
        APA001_42: '>90 ngày',
        APA001_45: 'Số ngày phải thu bình quân (DSO) là gì?',
        APA001_46: 'Cập nhật ngày',
        APA001_47: 'Lọc',
        APA001_48: 'Đưa vào CF-02 thu',
        APA001_49: 'Dữ liệu mới',
        APA001_50: 'Cùng kỳ năm ngoái',
        APA001_OVERDUE_RATIO: 'Tỷ lệ quá hạn',
    },
    en: {
        APA001_1: 'Accounts Receivable & Aging',
        APA001_5: 'Total Receivable',
        APA001_7: 'Avg Collection Period',
        APA001_8: 'Cash Cycle',
        APA001_9: 'bn VND',
        APA001_10: '%',
        APA001_11: 'days',
        APA001_12: 'All',
        APA001_13: 'Current',
        APA001_17: '>90 days',
        APA001_18: 'Customer',
        APA001_19: 'Invoice',
        APA001_20: 'Issue Date',
        APA001_21: 'Due Date',
        APA001_22: 'Outstanding',
        APA001_23: 'Overdue',
        APA001_24: 'Age Bucket',
        APA001_26: 'Period',
        APA001_27: 'DSO',
        APA001_30: 'Certified',
        APA001_31: 'Export Excel',
        APA001_32: 'Filter Overdue',
        APA001_33: 'Open Data Source',
        APA001_35: 'Loading AR data...',
        APA001_36: 'Cannot load data. Retry.',
        APA001_37: 'No open AR loaded.',
        APA001_38: 'Current',
        APA001_39: '1–30 days',
        APA001_40: '31–60 days',
        APA001_41: '61–90 days',
        APA001_42: '>90 days',
        APA001_45: 'What is DSO?',
        APA001_46: 'Update Date',
        APA001_47: 'Filter',
        APA001_48: 'Add to CF-02 inflow',
        APA001_49: 'Latest data',
        APA001_50: 'Same period last year',
        APA001_OVERDUE_RATIO: 'Overdue Ratio',
    },
}

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

export const screenState = ref<'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR'>('INITIAL')
export const totalAR = ref(285000000000)
export const overdueRate = ref(18.5)
export const avgCollectionDays = ref(45)
export const cashCycle = ref(72)

export interface ARAgingRow {
    customer: string;
    invoice: string;
    issueDate: string;
    dueDate: string;
    outstanding: number;
    overdueDays: number;
    bucket: string
}

export interface DSORow {
    period: string;
    dso: number;
    change: number;
    yoy: number;
    certified: boolean
}

export const agingRows = ref<ARAgingRow[]>([
    {
        customer: 'Công ty A',
        invoice: 'HD-001',
        issueDate: '2025-06-01',
        dueDate: '2025-07-01',
        outstanding: 15000000,
        overdueDays: 15,
        bucket: '1-30'
    },
    {
        customer: 'Công ty B',
        invoice: 'HD-002',
        issueDate: '2025-05-15',
        dueDate: '2025-06-15',
        outstanding: 8500000,
        overdueDays: 45,
        bucket: '31-60'
    },
    {
        customer: 'Công ty C',
        invoice: 'HD-003',
        issueDate: '2025-04-01',
        dueDate: '2025-05-01',
        outstanding: 22000000,
        overdueDays: 80,
        bucket: '61-90'
    },
])

export const dsoRows = ref<DSORow[]>([
    {period: '2025-Q2', dso: 45, change: -3, yoy: -8.2, certified: true},
    {period: '2025-Q1', dso: 48, change: 2, yoy: -5.1, certified: true},
    {period: '2024-Q4', dso: 46, change: -5, yoy: -3.4, certified: true},
])

export const toastMessage = ref('')
export const toastType = ref<'success' | 'error'>('success')
export const showToast = ref(false)

export function fmtMoney(n: number) {
    if (Math.abs(n) >= 1e9) return `${(n / 1e9).toFixed(1)} Tỷ`
    if (Math.abs(n) >= 1e6) return `${(n / 1e6).toFixed(0)} M`
    return new Intl.NumberFormat('vi-VN').format(n)
}

export function showToastMsg(msg: string, type: 'success' | 'error' = 'success') {
    toastMessage.value = msg;
    toastType.value = type;
    showToast.value = true
    setTimeout(() => {
        showToast.value = false
    }, 3000)
}

export async function loadData() {
    screenState.value = 'LOADING'
    await new Promise(r => setTimeout(r, 400))
    screenState.value = 'LOADED'
}

export function onExport() {
    showToastMsg(`${t('APA001_31')} ✓`, 'success')
}

export function onFilter() {
    showToastMsg(`${t('APA001_32')} ✓`, 'success')
}


