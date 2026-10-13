import {currentLang} from '@/composables/useLanguage'

import {ref} from 'vue'

export const i18n = {
    vi: {
        screenId: 'CFN-004',
        screenName: 'CFN-004 — Ngân sách Dòng tiền',
        loading: 'Đang tải...',
        error: 'Đã xảy ra lỗi',
        noData: 'Chưa có dữ liệu',
        save: 'Lưu',
        cancel: 'Hủy',
        export: 'Xuất Excel',
        refresh: 'Làm mới',
        budget: 'Ngân sách',
        actual: 'Thực tế',
        variance: 'Chênh lệch',
        variancePct: '% Chênh lệch',
        inflow: 'Dòng tiền vào',
        outflow: 'Dòng tiền ra',
        netCashFlow: 'Dòng tiền ròng',
    },
    en: {
        screenId: 'CFN-004',
        screenName: 'CFN-004 — Cash Flow Budget',
        loading: 'Loading...',
        error: 'Error occurred',
        noData: 'No data',
        save: 'Save',
        cancel: 'Cancel',
        export: 'Export Excel',
        refresh: 'Refresh',
        budget: 'Budget',
        actual: 'Actual',
        variance: 'Variance',
        variancePct: '% Variance',
        inflow: 'Inflow',
        outflow: 'Outflow',
        netCashFlow: 'Net Cash Flow',
    }
}

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

export const screenState = ref('INITIAL')
export const showToast = ref(false)
export const toastMessage = ref('')
export const toastType = ref<'success' | 'error'>('success')

export const kpiData = ref({
    totalBudgetInflow: 15000000000,
    totalActualInflow: 14250000000,
    totalBudgetOutflow: 12000000000,
    totalActualOutflow: 11500000000,
    netBudget: 3000000000,
    netActual: 2750000000,
})

export const budgetVsActualData = ref([
    {category: 'Thu từ bán hàng', budget: 12000000000, actual: 11500000000},
    {category: 'Thu khác', budget: 1000000000, actual: 950000000},
    {category: 'Thu tài chính', budget: 2000000000, actual: 1800000000},
    {category: 'Chi mua hàng', budget: -8000000000, actual: -7800000000},
    {category: 'Chi nhân viên', budget: -2500000000, actual: -2400000000},
    {category: 'Chi tài chính', budget: -1500000000, actual: -1300000000},
])

export function showToastMsg(msg: string, type: 'success' | 'error' = 'success') {
    toastMessage.value = msg
    toastType.value = type
    showToast.value = true
    setTimeout(() => {
        showToast.value = false
    }, 3000)
}

export function fmtMoney(n: number) {
    return new Intl.NumberFormat('vi-VN', {style: 'currency', currency: 'VND', minimumFractionDigits: 0}).format(n)
}

export function fmtPct(n: number) {
    return n.toFixed(1) + '%'
}

export async function exportExcel() {
    showToastMsg('Đang xuất Excel...', 'success')
    await new Promise(r => setTimeout(r, 1000))
    showToastMsg('Đã xuất Excel thành công!', 'success')
}

export async function loadData() {
    screenState.value = 'LOADING'
    await new Promise(r => setTimeout(r, 500))
    screenState.value = 'LOADED'
}


