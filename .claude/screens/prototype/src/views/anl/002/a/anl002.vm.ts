import {currentLang} from '@/composables/useLanguage'

/**
 * ANL002 - Cân bằng lại danh mục (Portfolio Rebalancing)
 * ViewModel - Logic & State
 * Screen Type: S9 — Workflow Form
 * Pattern: 3-step workflow (Drift → Trades → Confirm)
 */
import {computed, ref} from 'vue'

// ============ Types ============
export type Step = 1 | 2 | 3

export interface AllocationRow {
    sector: string
    current: number
    target: number
    drift: number
    status: 'over' | 'under' | 'ok'
}

export interface TradeRow {
    action: 'BUY' | 'SELL'
    symbol: string
    name: string
    sector: string
    quantity: number
    price: number
    value: number
    fee: number
    reason: string
}

export interface KPI {
    currentDE: number
    targetDE: number
    drift: number
    tradesNeeded: number
    totalFee: number
}

// ============ i18n ============
export const i18n = {
    vi: {
        ANL002_1: 'Cân bằng lại danh mục',
        ANL002_2: 'Danh mục:',
        ANL002_3: 'Danh mục chính',
        ANL002_4: 'Danh mục dài hạn',
        ANL002_5: 'Nợ/Vốn hiện tại',
        ANL002_6: 'Nợ/Vốn mục tiêu',
        ANL002_7: 'Độ lệch',
        ANL002_8: 'Trades cần thực hiện',
        ANL002_9: 'Tổng phí ước tính',
        ANL002_10: 'Ngành',
        ANL002_11: 'Hiện tại',
        ANL002_12: 'Mục tiêu',
        ANL002_13: 'Chênh lệch',
        ANL002_14: 'Trạng thái',
        ANL002_15: 'Vượt mục tiêu',
        ANL002_16: 'Dưới mục tiêu',
        ANL002_17: 'Cân bằng',
        ANL002_18: 'Hành động',
        ANL002_19: 'Bán',
        ANL002_20: 'Mua',
        ANL002_21: 'Giữ',
        ANL002_22: 'Mã CK',
        ANL002_23: 'Khối lượng',
        ANL002_24: 'Giá',
        ANL002_25: 'Giá trị',
        ANL002_26: 'Phí ước tính',
        ANL002_27: 'Lý do',
        ANL002_28: 'Tên chứng khoán',
        ANL002_29: 'Huỷ',
        ANL002_30: 'Cập nhật Target',
        ANL002_31: 'Thực hiện',
        ANL002_32: 'Danh mục đã cân bằng',
        ANL002_33: 'Không có giao dịch nào cần thực hiện.',
        ANL002_34: 'Thực hiện thành công',
        ANL002_35: 'Đã thực hiện {n} giao dịch.',
        ANL002_36: 'Thử lại',
        ANL002_37: 'So sánh phân bổ',
        ANL002_38: 'Trades đề xuất',
        ANL002_39: 'Giá trị chênh lệch',
        ANL002_40: 'Xác nhận thực hiện',
        ANL002_44: 'Xem Drift',
        ANL002_45: 'Xem Trades',
        ANL002_46: 'Xác nhận',
        ANL002_47: 'Xong',
        ANL002_48: 'Đang phát triển',
        ANL002_49: 'Đã xảy ra lỗi khi tải dữ liệu rebalance.',
    },
    en: {
        ANL002_1: 'Portfolio Rebalance',
        ANL002_2: 'Portfolio:',
        ANL002_3: 'Main Portfolio',
        ANL002_4: 'Long-term Portfolio',
        ANL002_5: 'Current D/E',
        ANL002_6: 'Target D/E',
        ANL002_7: 'Drift',
        ANL002_8: 'Trades Needed',
        ANL002_9: 'Total Est. Fee',
        ANL002_10: 'Sector',
        ANL002_11: 'Current',
        ANL002_12: 'Target',
        ANL002_13: 'Diff',
        ANL002_14: 'Status',
        ANL002_15: 'Over',
        ANL002_16: 'Under',
        ANL002_17: 'OK',
        ANL002_18: 'Action',
        ANL002_19: 'Sell',
        ANL002_20: 'Buy',
        ANL002_21: 'Hold',
        ANL002_22: 'Symbol',
        ANL002_23: 'Qty',
        ANL002_24: 'Price',
        ANL002_25: 'Value',
        ANL002_26: 'Fee',
        ANL002_27: 'Reason',
        ANL002_28: 'Name',
        ANL002_29: 'Cancel',
        ANL002_30: 'Update Target',
        ANL002_31: 'Execute',
        ANL002_32: 'Portfolio Balanced',
        ANL002_33: 'No trades needed.',
        ANL002_34: 'Execution successful',
        ANL002_35: '{n} trades executed.',
        ANL002_36: 'Retry',
        ANL002_37: 'Allocation Comparison',
        ANL002_38: 'Proposed Trades',
        ANL002_39: 'Drift Value',
        ANL002_40: 'Confirm Execution',
        ANL002_44: 'View Drift',
        ANL002_45: 'View Trades',
        ANL002_46: 'Confirm',
        ANL002_47: 'Done',
        ANL002_48: 'In development',
        ANL002_49: 'Error loading rebalance data.',
    },
}

export type I18nKey = keyof typeof i18n.vi

export function t(key: I18nKey): string {
    return (i18n[currentLang.value as keyof typeof i18n] as Record<string, string>)[key] || key
}

// ============ Mock Data ============
const MOCK_ALLOCATIONS: AllocationRow[] = [
    {sector: 'Ngân hàng', current: 35, target: 30, drift: 5, status: 'over'},
    {sector: 'Bảo hiểm', current: 20, target: 25, drift: -5, status: 'under'},
    {sector: 'Công nghệ', current: 25, target: 25, drift: 0, status: 'ok'},
    {sector: 'Tài chính', current: 20, target: 20, drift: 0, status: 'ok'},
]

const MOCK_TRADES: TradeRow[] = [
    {
        action: 'SELL',
        symbol: 'VCB',
        name: 'Vietcombank',
        sector: 'Ngân hàng',
        quantity: 50,
        price: 85000,
        value: 4250000,
        fee: 12750,
        reason: 'Overweight: +5%'
    },
    {
        action: 'BUY',
        symbol: 'BVH',
        name: 'Bảo hiểm Vietinbank',
        sector: 'Bảo hiểm',
        quantity: 40,
        price: 62500,
        value: 2500000,
        fee: 7500,
        reason: 'Underweight: -5%'
    },
]

const MOCK_KPI: KPI = {
    currentDE: 35,
    targetDE: 30,
    drift: 5,
    tradesNeeded: 2,
    totalFee: 20250,
}

export const portfolios = [
    {value: 'main', label: 'Danh mục chính'},
    {value: 'longterm', label: 'Danh mục dài hạn'},
]

// ============ State ============
export const screenState = ref<'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR'>('INITIAL')
export const currentStep = ref<Step>(1)
export const selectedPortfolio = ref('main')
/**
 * Context contract (SPEC §3.2 / §14.1): `portfolioId` là param bắt buộc,
 * được truyền từ PFL-001a / ANL-001a và khôi phục khi quay lại (restoreOnBack).
 */
export const currentPortfolioId = ref('')
export const kpi = ref<KPI | null>(null)
export const allocations = ref<AllocationRow[]>([])
export const trades = ref<TradeRow[]>([])
export const toastMessage = ref('')
export const toastType = ref<'success' | 'error'>('success')
export const showToast = ref(false)

// ============ Computed ============
export const currentDEClass = computed(() => (kpi.value?.drift ?? 0) > 0 ? 'warning' : 'neutral')
export const driftClass = computed(() => {
    const d = kpi.value?.drift ?? 0
    if (d > 2 || d < -2) return 'warning'
    return 'neutral'
})

// ============ Helpers ============
export function fmtMoney(amount: number): string {
    if (Math.abs(amount) >= 1e6) {
        return `${(amount / 1e6).toFixed(0)} M đ`
    }
    return `${amount.toLocaleString('vi-VN')} đ`
}

export function fmtPct(value: number): string {
    return `${value >= 0 ? '+' : ''}${value}%`
}

export function getStatusClass(status: AllocationRow['status']): string {
    return `badge--${status}`
}

export function getDriftBarWidth(current: number, target: number): number {
    return Math.max(current, target)
}

export function showToastMsg(msg: string, type: 'success' | 'error' = 'success') {
    toastMessage.value = msg
    toastType.value = type
    showToast.value = true
    setTimeout(() => {
        showToast.value = false
    }, 3000)
}

// ============ Actions ============
export function goToStep(step: Step) {
    currentStep.value = step
}

export function nextStep() {
    if (currentStep.value < 3) {
        currentStep.value = (currentStep.value + 1) as Step
    }
}

export function prevStep() {
    if (currentStep.value > 1) {
        currentStep.value = (currentStep.value - 1) as Step
    }
}

export function onCancel() {
    showToastMsg(t('ANL002_29'), 'error')
}

export function onUpdateTarget() {
    showToastMsg(`${t('ANL002_30')} — ${t('ANL002_48')}`, 'success')
}

export function onExecute() {
    nextStep()
}

export function onConfirmExecute() {
    showToastMsg(`${t('ANL002_34')}! ${t('ANL002_35').replace('{n}', String(trades.value.length))}`, 'success')
}

export function onRetry() {
    loadData(currentPortfolioId.value)
}

export function onPortfolioChange() {
    currentPortfolioId.value = selectedPortfolio.value
    loadData(currentPortfolioId.value)
}

/**
 * Nạp dữ liệu rebalance theo context contract.
 * @param portfolioId — `portfolioId` từ query (bắt buộc theo SPEC §14.1).
 */
export async function loadData(portfolioId?: string | null): Promise<void> {
    screenState.value = 'LOADING'
    try {
        await new Promise(r => setTimeout(r, 400))
        if (portfolioId) {
            currentPortfolioId.value = portfolioId
            // Đồng bộ selector khi id truyền vào khớp một danh mục trong catalog.
            const match = portfolios.find(
                p => p.value === portfolioId || p.value.toLowerCase() === portfolioId.toLowerCase(),
            )
            if (match) selectedPortfolio.value = match.value
        }
        kpi.value = MOCK_KPI
        allocations.value = MOCK_ALLOCATIONS
        trades.value = MOCK_TRADES
        currentStep.value = 1
        screenState.value = 'LOADED'
    } catch {
        screenState.value = 'ERROR'
        showToastMsg(t('ANL002_49'), 'error')
    }
}


