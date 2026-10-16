import {currentLang} from '@/composables/useLanguage'

/**
 * APA002 - Accounts Payable & Aging
 * ViewModel
 */
import {ref} from 'vue'

export const i18n = {
    vi: {
        APA002_1: 'Phải trả & Lịch đến hạn',
        APA002_6: 'Tổng phải trả',
        APA002_7: 'Số ngày phải trả BQ',
        APA002_8: 'Tiết kiệm chiết khấu sớm',
        APA002_9: 'Đến hạn trong 7 ngày',
        APA002_10: 'Ngày',
        APA002_11: 'Tất cả',
        APA002_12: 'Trong hạn',
        APA002_17: 'Nhà cung cấp',
        APA002_20: 'Số tiền',
        APA002_22: 'Tiết kiệm được',
        APA002_25: 'Số ngày phải trả',
        APA002_29: 'Số ngày phải trả BQ — 24 tháng',
        APA002_30: 'DSO & Nhóm quá hạn',
        APA002_31: 'Xuất lịch thanh toán',
        APA002_35: 'Đang tải dữ liệu…',
        APA002_36: 'Không thể tải dữ liệu. Thử lại.',
        APA002_37: 'Thử lại',
        APA002_39: 'Không có khoản đến hạn tuần này.',
        APA002_47: 'Hóa đơn',
        APA002_49: 'Giải thích DPO',
        APA002_50: 'Làm mới',
        APA002_52: 'Lọc theo tuổi nợ',
        APA002_53: 'Chiết khấu sớm nếu trả trước',
        APA002_55: 'Phải trả trong 7 ngày tới',
        APA002_59: 'Tỷ',
    },
            'APA002A_CK_S_M': 'CK sớm',
        'APA002A_H_P_NG': 'Hợp đồng',
        'APA002A_K': 'Kỳ',
        'APA002A_THAY_I': 'Thay đổi',
        'APA002A_TR_NG_TH_I': 'Trạng thái',
        'APA002A_X_C_MINH': 'Xác minh',
        'APA002A_YOY': 'YoY',
        'APA002A_O_H_N': 'đáo hạn',
en: {
        APA002_1: 'Accounts Payable & Aging Schedule',
        APA002_6: 'Total Payable',
        APA002_7: 'Avg Days Payable',
        APA002_8: 'Early Payment Savings',
        APA002_9: 'Due in 7 days',
        APA002_10: 'Days',
        APA002_11: 'All',
        APA002_12: 'Current',
        APA002_17: 'Supplier',
        APA002_20: 'Amount',
        APA002_22: 'Savings',
        APA002_25: 'DPO',
        APA002_29: 'DPO — 24 months',
        APA002_30: 'DPO & Aging Buckets',
        APA002_31: 'Export Payment Schedule',
        APA002_35: 'Loading data…',
        APA002_36: 'Cannot load data. Retry.',
        APA002_37: 'Retry',
        APA002_39: 'No payments due this week.',
        APA002_47: 'Invoice',
        APA002_49: 'DPO Explanation',
        APA002_50: 'Refresh',
        APA002_52: 'Filter by aging',
        APA002_53: 'Early discount if paid sooner',
        APA002_55: 'Payables due next 7 days',
        APA002_59: 'bn',
        'APA002A_CK_S_M': 'CK sớm',
        'APA002A_H_P_NG': 'Hợp đồng',
        'APA002A_K': 'Kỳ',
        'APA002A_THAY_I': 'Thay đổi',
        'APA002A_TR_NG_TH_I': 'Trạng thái',
        'APA002A_X_C_MINH': 'Xác minh',
        'APA002A_YOY': 'YoY',
        'APA002A_O_H_N': 'đáo hạn',
    },
}

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

export const screenState = ref<'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR'>('INITIAL')
export const totalAP = ref(156000000000)
export const avgDPO = ref(38)
export const earlyPaySavings = ref(420000000)
export const dueIn7Days = ref(8500000000)

export interface APSupplierRow {
    supplier: string;
    contract: string;
    dueDate: string;
    amount: number;
    discountPct: number;
    savings: number;
    status: 'current' | 'overdue' | 'due-soon'
}

export interface APBucketRow {
    period: string;
    dpo: number;
    change: number;
    yoy: number;
    verified: boolean
}

export const supplierRows = ref<APSupplierRow[]>([
    {
        supplier: 'Nhà cung cấp A',
        contract: 'HD-001',
        dueDate: '2025-07-20',
        amount: 25000000,
        discountPct: 2.0,
        savings: 500000,
        status: 'due-soon'
    },
    {
        supplier: 'Nhà cung cấp B',
        contract: 'HD-002',
        dueDate: '2025-07-25',
        amount: 15000000,
        discountPct: 1.5,
        savings: 225000,
        status: 'current'
    },
    {
        supplier: 'Nhà cung cấp C',
        contract: 'HD-003',
        dueDate: '2025-07-10',
        amount: 12000000,
        discountPct: 0,
        savings: 0,
        status: 'overdue'
    },
])

export const bucketRows = ref<APBucketRow[]>([
    {period: '2025-Q2', dpo: 38, change: -2, yoy: -5.3, verified: true},
    {period: '2025-Q1', dpo: 40, change: 3, yoy: -2.1, verified: true},
    {period: '2024-Q4', dpo: 37, change: -4, yoy: -1.8, verified: true},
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
    showToastMsg(`${t('APA002_31')} ✓`, 'success')
}

export function onRefresh() {
    loadData();
    showToastMsg(`${t('APA002_50')} ✓`, 'success')
}

export function onFilter() {
    showToastMsg(`${t('APA002_52')} ✓`, 'success')
}


