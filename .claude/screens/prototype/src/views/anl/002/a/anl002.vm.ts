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
        'ANL002A_1': 'Cân bằng lại danh mục',
        'ANL002A_10': 'Hành động',
        'ANL002A_11': 'Bán',
        'ANL002A_12': 'Danh mục:',
        'ANL002A_13': 'Mua',
        'ANL002A_14': 'Giữ',
        'ANL002A_15': 'Mã CK',
        'ANL002A_16': 'Khối lượng',
        'ANL002A_17': 'Giá',
        'ANL002A_18': 'Giá trị',
        'ANL002A_19': 'Phí ước tính',
        'ANL002A_2': 'Ngành',
        'ANL002A_20': 'Lý do',
        'ANL002A_21': 'Tên chứng khoán',
        'ANL002A_22': 'Huỷ',
        'ANL002A_23': 'Danh mục chính',
        'ANL002A_24': 'Cập nhật Target',
        'ANL002A_25': 'Thực hiện',
        'ANL002A_26': 'Danh mục đã cân bằng',
        'ANL002A_27': 'Không có giao dịch nào cần thực hiện.',
        'ANL002A_28': 'Thực hiện thành công',
        'ANL002A_29': 'Đã thực hiện {n} giao dịch.',
        'ANL002A_3': 'Hiện tại',
        'ANL002A_30': 'Thử lại',
        'ANL002A_31': 'So sánh phân bổ',
        'ANL002A_32': 'Trades đề xuất',
        'ANL002A_33': 'Giá trị chênh lệch',
        'ANL002A_34': 'Danh mục dài hạn',
        'ANL002A_35': 'Xác nhận thực hiện',
        'ANL002A_36': 'Xem độ lệch',
        'ANL002A_37': 'Xem lệnh',
        'ANL002A_38': 'Xác nhận',
        'ANL002A_39': 'Xong',
        'ANL002A_4': 'Mục tiêu',
        'ANL002A_40': 'Đang phát triển',
        'ANL002A_41': 'Đã xảy ra lỗi khi tải dữ liệu rebalance.',
        'ANL002A_42': 'Nợ/Vốn hiện tại',
        'ANL002A_43': 'Dữ liệu minh họa (MOCK). Drift = hiện tại − mục tiêu; lợi ích tái cân bằng cần xét chi phí/phí/slippage/thuế (Active Portfolio Management).',
        'ANL002A_44': 'Tác động giá/slippage (minh họa)',
        'ANL002A_45': 'Độ nhạy chi phí (bật/tắt minh họa)',
        'ANL002A_46': 'Lệnh',
        'ANL002A_47': 'Nợ/Vốn mục tiêu',
        'ANL002A_48': 'Độ lệch',
        'ANL002A_49': 'Trades cần thực hiện',
        'ANL002A_5': 'Chênh lệch',
        'ANL002A_50': 'Tổng phí ước tính',
        'ANL002A_51': 'Bảng so sánh phân bổ',
        'ANL002A_52': 'Tóm tắt rebalance',
        'ANL002A_53': 'Nợ/Vốn hiện tại',
        'ANL002A_54': 'Nợ/Vốn mục tiêu',
        'ANL002A_55': 'Số lượng trades',
        'ANL002A_56': 'Bảng điều khiển độ nhạy',
        'ANL002A_57': 'Bật/tắt ảnh hưởng chi phí giao dịch',
        'ANL002A_58': 'Bảng lệnh đề xuất',
        'ANL002A_6': 'Trạng thái',
        'ANL002A_7': 'Vượt mục tiêu',
        'ANL002A_8': 'Dưới mục tiêu',
        'ANL002A_9': 'Cân bằng'
    },
    en: {
        'ANL002A_1': 'Portfolio Rebalance (MOCK workflow)',
        'ANL002A_10': 'Action',
        'ANL002A_11': 'Sell',
        'ANL002A_12': 'Portfolio:',
        'ANL002A_13': 'Buy',
        'ANL002A_14': 'Hold',
        'ANL002A_15': 'Symbol',
        'ANL002A_16': 'Qty',
        'ANL002A_17': 'Price',
        'ANL002A_18': 'Value',
        'ANL002A_19': 'Fee',
        'ANL002A_2': 'Sector',
        'ANL002A_20': 'Reason',
        'ANL002A_21': 'Name',
        'ANL002A_22': 'Cancel',
        'ANL002A_23': 'Main Portfolio',
        'ANL002A_24': 'Update Target',
        'ANL002A_25': 'Execute',
        'ANL002A_26': 'Portfolio Balanced',
        'ANL002A_27': 'No trades needed.',
        'ANL002A_28': 'Execution successful',
        'ANL002A_29': '{n} trades executed.',
        'ANL002A_3': 'Current',
        'ANL002A_30': 'Retry',
        'ANL002A_31': 'Allocation Comparison',
        'ANL002A_32': 'Proposed trades (MOCK)',
        'ANL002A_33': 'Drift Value',
        'ANL002A_34': 'Long-term Portfolio',
        'ANL002A_35': 'Confirm execution (MOCK)',
        'ANL002A_36': 'View Drift',
        'ANL002A_37': 'View Trades',
        'ANL002A_38': 'Confirm',
        'ANL002A_39': 'Done',
        'ANL002A_4': 'Target',
        'ANL002A_40': 'In development',
        'ANL002A_41': 'Error loading rebalance data.',
        'ANL002A_42': 'Current D/E',
        'ANL002A_43': 'Illustrative data (MOCK). Drift = current − target; rebalancing benefit should consider costs/fees/slippage/taxes (Active Portfolio Management).',
        'ANL002A_44': 'Price impact/slippage (illustrative)',
        'ANL002A_45': 'Cost sensitivity (illustrative toggle)',
        'ANL002A_46': 'Order',
        'ANL002A_47': 'Target D/E',
        'ANL002A_48': 'Drift',
        'ANL002A_49': 'Proposed trades',
        'ANL002A_5': 'Diff',
        'ANL002A_50': 'Total est. cost (MOCK)',
        'ANL002A_51': 'Allocation comparison table',
        'ANL002A_52': 'Rebalance summary',
        'ANL002A_53': 'Current D/E',
        'ANL002A_54': 'Target D/E',
        'ANL002A_55': 'Number of trades',
        'ANL002A_56': 'Sensitivity panel',
        'ANL002A_57': 'Toggle cost sensitivity illustration',
        'ANL002A_58': 'Proposed trades table',
        'ANL002A_6': 'Status',
        'ANL002A_7': 'Over',
        'ANL002A_8': 'Under',
        'ANL002A_9': 'OK'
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
    if (Math.abs(amount) >= 1e6) return `${(amount / 1e6).toFixed(2)} ${currentLang.value === 'vi' ? 'Tr' : 'M'}`
    return amount.toLocaleString(currentLang.value === 'vi' ? 'vi-VN' : 'en-US')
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


