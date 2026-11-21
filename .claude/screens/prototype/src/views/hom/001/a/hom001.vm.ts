import {computed, ref, watch} from 'vue'
import {currentLang, setLanguage} from '@/composables/useLanguage'
import {useAuthStore} from '@/store/auth'
import {useRouter} from 'vue-router'

// ============================================================
// LAYER 1: I18N - Exact match with SPEC §13 keys
// ============================================================
export const i18n = {
    vi: {
        'HOM001A_1': 'Trung tâm Ra quyết định Tài chính',
        'HOM001A_10': 'vì các khoản dòng tiền đã bị khóa',
        'HOM001A_11': 'Xử lý thiếu hụt tiền',
        'HOM001A_12': '→',
        'HOM001A_13': 'Xem chi tiết',
        'HOM001A_14': 'Chỉ số tài chính',
        'HOM001A_15': 'Tiền mặt',
        'HOM001A_16': 'ABC',
        'HOM001A_17': 'Đủ tiền cho các nợ cần trả',
        'HOM001A_18': 'Chưa đủ để trả hết nợ hiện tại',
        'HOM001A_19': 'Tiền mặt khả dụng hôm nay. Cần giữ ít nhất 120 tỷ để an toàn.',
        'HOM001A_2': 'Hành động cần thiết',
        'HOM001A_20': 'Khách chưa trả tiền',
        'HOM001A_21': 'ngày',
        'HOM001A_22': 'mục tiêu',
        'HOM001A_23': 'Khách chưa trả tiền. Trung bình',
        'HOM001A_24': 'ngày để thu được một khoản, cao hơn mục tiêu 20 ngày.',
        'HOM001A_25': 'Công nợ cần trả trong 7 ngày',
        'HOM001A_26': 'ngân sách',
        'HOM001A_27': 'Công ty TNHH Đầu tư và Thương mại ABC',
        'HOM001A_28': 'Phải trả trong 7 ngày tới. Chiếm 89% ngân sách, vẫn trong phạm vi an toàn.',
        'HOM001A_29': 'Khả năng trả nợ',
        'HOM001A_3': 'Đặt mục tiêu mới',
        'HOM001A_30': 'Đo lường khả năng trả các nợ ngắn hạn. Tài sản lưu động / Nợ phải trả =',
        'HOM001A_31': 'Vòng quay tiền',
        'HOM001A_32': 'Vòng quay tiền hoạt động: Thời gian thu tiền - thời gian trả tiền =',
        'HOM001A_33': 'ngày. Mục tiêu ≤ 60 ngày.',
        'HOM001A_34': 'Dòng bảo đảm vay',
        'HOM001A_35': '10–25% (Cần theo dõi)',
        'HOM001A_36': '≥ 25% (Tốt)',
        'HOM001A_37': '< 10% (Nguy cơ vi phạm)',
        'HOM001A_38': 'Kỳ',
        'HOM001A_39': 'Khoảng trống còn lại trước khi vi phạm điều khoản vay. Cảnh báo khi dưới 25%.',
        'HOM001A_4': 'Công nợ phải thu đã được thu hồi',
        'HOM001A_40': 'trạng thái tốt',
        'HOM001A_41': 'cảnh báo',
        'HOM001A_42': 'nghiêm trọng',
        'HOM001A_43': 'trạng thái bình thường',
        'HOM001A_44': 'Bảng số liệu 12 tháng',
        'HOM001A_45': 'Mỗi hàng là một kỳ',
        'HOM001A_46': 'Kỳ',
        'HOM001A_47': 'Lợi nhuận ròng (%)',
        'HOM001A_48': 'Thời gian thu tiền trung bình (ngày)',
        'HOM001A_49': 'Chọn kỳ báo cáo',
        'HOM001A_5': 'Đã thu hồi 85% công nợ quá hạn từ khách hàng ABC',
        'HOM001A_50': 'Vòng quay (ngày)',
        'HOM001A_51': 'Tiền (tỷ)',
        'HOM001A_52': '(dự báo)',
        'HOM001A_53': 'Bảng số liệu tài chính 12 tháng theo từng kỳ',
        'HOM001A_54': 'Xu hướng tiền mặt 12 tháng',
        'HOM001A_55': '━━ Số tiền thực tế có',
        'HOM001A_56': '— — So với mục tiêu chuẩn',
        'HOM001A_57': 'Câu hỏi: Số tiền thực có đang tăng so với mục tiêu không?',
        'HOM001A_58': 'Đường đứt màu đỏ = ngày 25/08 đã vi phạm ngưỡng',
        'HOM001A_59': 'Biểu đồ số tiền mặt thực tế so với mục tiêu',
        'HOM001A_6': 'Đăng xuất',
        'HOM001A_60': 'Nguyễn Văn A',
        'HOM001A_61': 'Biểu đồ xu hướng tiền mặt 4 kỳ',
        'HOM001A_62': 'Cảnh báo cần hành động',
        'HOM001A_63': '⚠ Thiếu tiền mặt',
        'HOM001A_64': 'Ngày 25/08 đã vi phạm ngưỡng — công ty cần thêm 2,3 tỷ để trả hết nợ.',
        'HOM001A_65': 'Từ hệ thống cảnh báo nợ phải thu',
        'HOM001A_66': '⚠ Dòng bảo đảm vay còn thấp',
        'HOM001A_67': 'Khoản bảo đảm vay còn 22% (cảnh báo ở 25%). Hãy hành động trước khi vi phạm cam kết vay.',
        'HOM001A_68': '✓ Không có cảnh báo',
        'HOM001A_69': 'Tất cả dữ liệu đã cập nhật mới (≤ 3 ngày). Báo cáo đã được chứng thực.',
        'HOM001A_7': 'Ngày',
        'HOM001A_70': 'Xem chi tiết',
        'HOM001A_71': 'mở menu',
        'HOM001A_72': 'Xem chi tiết',
        'HOM001A_73': 'Truy cập nhanh:',
        'HOM001A_74': '🔍 Lợi nhuận / Chi phí',
        'HOM001A_75': '📊 Theo dõi nhiều kỳ',
        'HOM001A_76': 'ƒ Công thức tài chính',
        'HOM001A_77': '💰 Quản lý tiền mặt',
        'HOM001A_78': '📈 Quản lý nợ phải thu',
        'HOM001A_79': '📁 Nguồn số liệu',
        'HOM001A_8': 'có thiếu',
        'HOM001A_80': '⚙ Chứng thực số',
        'HOM001A_81': 'Đang tải dữ liệu…',
        'HOM001A_82': '✓ Đã chốt (22/09)',
        'HOM001A_83': 'Không có cảnh báo nào cần hành động.',
        'HOM001A_84': 'Chọn kỳ khác để kiểm tra.',
        'HOM001A_85': 'Không thể tải dữ liệu. Vui lòng thử lại.',
        'HOM001A_86': '🔄 Thử lại',
        'HOM001A_87': '·',
        'HOM001A_88': 'Đã chốt',
        'HOM001A_89': '25/08 — Đã vi phạm',
        'HOM001A_9': 'tỷ',
        'HOM001A_90': 'Đã khóa v1',
        'HOM001A_91': 'Đã khóa v2',
        'HOM001A_92': 'Tối ưu',
        'HOM001A_93': 'Chứng thực',
        'HOM001A_94': '·',
        'HOM001A_95': 'tỷ',
        'HOM001A_96': 'Đã chọn',
        'HOM001A_97': '. Biểu đồ sẽ cập nhật theo.',
        'HOM001A_98': 'tỷ',
        'HOM001A_99': 'HOM001: Ra quyết định + Trung tâm'
    },
    en: {
        'HOM001A_1': 'Financial Decision Center',
        'HOM001A_10': 'due to locked cash flows',
        'HOM001A_11': 'Handle Cash Shortfall',
        'HOM001A_12': '→',
        'HOM001A_13': 'View details',
        'HOM001A_14': 'Financial Metrics',
        'HOM001A_15': 'Cash',
        'HOM001A_16': 'ABC',
        'HOM001A_17': 'Sufficient for current payables',
        'HOM001A_18': 'Insufficient for current payables',
        'HOM001A_19': 'Available cash today. Keep at least 120B for safety.',
        'HOM001A_2': 'Action Required',
        'HOM001A_20': 'Unpaid Customers',
        'HOM001A_21': 'days',
        'HOM001A_22': 'target',
        'HOM001A_23': 'Unpaid customers. Average',
        'HOM001A_24': 'days to collect, 20 days above target.',
        'HOM001A_25': 'Payables Due in 7 Days',
        'HOM001A_26': 'budget',
        'HOM001A_27': 'ABC Investment and Trading Co., Ltd.',
        'HOM001A_28': 'Due in next 7 days. 89% of budget, within safe range.',
        'HOM001A_29': 'Debt Service Ability',
        'HOM001A_3': 'Set New Target',
        'HOM001A_30': 'Measures ability to pay short-term debt. Current Assets / Current Liabilities =',
        'HOM001A_31': 'Cash Conversion Cycle',
        'HOM001A_32': 'Cash cycle: Collection period - Payment period =',
        'HOM001A_33': 'days. Target ≤ 60 days.',
        'HOM001A_34': 'Debt Service Coverage',
        'HOM001A_35': '10–25% (Monitor)',
        'HOM001A_36': '≥ 25% (Good)',
        'HOM001A_37': '< 10% (Violation Risk)',
        'HOM001A_38': 'Period',
        'HOM001A_39': 'Remaining headroom before covenant breach. Warning below 25%.',
        'HOM001A_4': 'Accounts Receivable Collected',
        'HOM001A_40': 'good status',
        'HOM001A_41': 'warning',
        'HOM001A_42': 'critical',
        'HOM001A_43': 'normal status',
        'HOM001A_44': '12-Month Data Table',
        'HOM001A_45': 'Each row is a period',
        'HOM001A_46': 'Period',
        'HOM001A_47': 'Net Profit (%)',
        'HOM001A_48': 'Average Collection Period (days)',
        'HOM001A_49': 'Select reporting period',
        'HOM001A_5': 'Recovered 85% of overdue receivables from ABC customer',
        'HOM001A_50': 'Cash Cycle (days)',
        'HOM001A_51': 'Cash (B)',
        'HOM001A_52': '(forecast)',
        'HOM001A_53': '12-Month Financial Data Table by Period',
        'HOM001A_54': '12-Month Cash Trend',
        'HOM001A_55': '━━ Actual Cash Balance',
        'HOM001A_56': '— — vs Standard Target',
        'HOM001A_57': 'Question: Is actual cash growing vs target?',
        'HOM001A_58': 'Red dashed line = 25/08 breach date',
        'HOM001A_59': 'Chart of actual vs target cash',
        'HOM001A_6': 'Logout',
        'HOM001A_60': 'Nguyen Van A',
        'HOM001A_61': '4-Period Cash Trend Chart',
        'HOM001A_62': 'Alerts Requiring Action',
        'HOM001A_63': '⚠ Cash Shortfall',
        'HOM001A_64': '25/08 threshold breached — company needs additional 2.3B to cover payables.',
        'HOM001A_65': 'From AR/AP alert system',
        'HOM001A_66': '⚠ Low Debt Service Coverage',
        'HOM001A_67': 'Debt coverage at 22% (warning at 25%). Act before covenant breach.',
        'HOM001A_68': '✓ No Alerts',
        'HOM001A_69': 'All data up to date (≤ 3 days). Report has been certified.',
        'HOM001A_7': 'Date',
        'HOM001A_70': 'View details',
        'HOM001A_71': 'open menu',
        'HOM001A_72': 'View details',
        'HOM001A_73': 'Quick Access:',
        'HOM001A_74': '🔍 Profit / Expense',
        'HOM001A_75': '📊 Multi-Period Tracking',
        'HOM001A_76': 'ƒ Financial Formulas',
        'HOM001A_77': '💰 Cash Management',
        'HOM001A_78': '📈 AR Management',
        'HOM001A_79': '📁 Data Sources',
        'HOM001A_8': 'has shortfall',
        'HOM001A_80': '⚙ Digital Certification',
        'HOM001A_81': 'Loading data…',
        'HOM001A_82': '✓ Certified (22/09)',
        'HOM001A_83': 'No alerts requiring action.',
        'HOM001A_84': 'Check another period.',
        'HOM001A_85': 'Unable to load data. Please retry.',
        'HOM001A_86': '🔄 Retry',
        'HOM001A_87': '·',
        'HOM001A_88': 'Certified',
        'HOM001A_89': '25/08 — Breached',
        'HOM001A_9': 'billion',
        'HOM001A_90': 'Locked v1',
        'HOM001A_91': 'Locked v2',
        'HOM001A_92': 'Optimized',
        'HOM001A_93': 'Certification',
        'HOM001A_94': '·',
        'HOM001A_95': 'B',
        'HOM001A_96': 'Selected',
        'HOM001A_97': '. Chart will update.',
        'HOM001A_98': 'B',
        'HOM001A_99': 'HOM001: Decision + Hub'
    }
}

const langMap = computed(() => {
    const lang = currentLang.value
    const langData = i18n[lang]
    return (key: string): string => langData?.[key as keyof typeof langData] || key
})

export function t(key: string): string {
    return langMap.value(key)
}

export function setLang(lang: 'vi' | 'en') {
    setLanguage(lang)
}

// ============================================================
// LAYER 2: STATE & DATA MODELS
// ============================================================
export const screenState = ref<'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR'>('INITIAL')
export const toastMessage = ref('')
export const toastType = ref<'success' | 'error'>('success')
export const showToast = ref(false)
export const showUserMenu = ref(false)

export function showToastMsg(msg: string, type: 'success' | 'error' = 'success') {
    toastMessage.value = msg
    toastType.value = type
    showToast.value = true
    setTimeout(() => {
        showToast.value = false
    }, 3000)
}

export function dismissToast() {
    showToast.value = false
}

export function openUserMenu() {
    showUserMenu.value = true
}

export function closeUserMenu() {
    showUserMenu.value = false
}

export function logoutUser() {
    const authStore = useAuthStore()
    authStore.logout()
    const router = useRouter()
    router.replace({name: 'Login'})
}

// Company & Period
export const companyDisplay = ref('ABC')
export const userInitials = ref('NVA')

export const availablePeriods = ref([
    {id: '2025-Q4', label: '2025-Q4'},
    {id: '2026-Q1', label: '2026-Q1'},
    {id: '2026-Q2', label: '2026-Q2'},
    {id: '2026-Q3', label: '2026-Q3', isCurrent: true},
    {id: '2026-Q4', label: '2026-Q4 (dự báo)'},
])

export const selectedPeriod = ref('2026-Q3')

export const certification = ref({
    status: 'certified',
    certDate: '22/09/2026'
})

// Cash Shortfall (PRIMARY CTA)
export const cashShortfall = ref({
    shortfallAmount: '2,3',
    breachDate: '25/08/2026',
    scenario: 'Đã khóa v2',
    cfLocked: true
})

// KPI Cards (6 cards per SPEC)
export interface KpiCard {
    id: string
    labelKey: string
    value: string
    detailKey?: string
    footerKey?: string
    variant: 'primary' | 'success' | 'warning' | 'info' | 'danger' | 'neutral'
    valueClass?: string
    iconClass: string
    iconPath: string
    navigationTarget: string
}

export const kpiCards = ref<KpiCard[]>([
    {
        id: 'cash',
        labelKey: 'HOM001_19',
        value: '154,23 tỷ',
        detailKey: 'HOM001_22',
        footerKey: 'HOM001_20',
        variant: 'success',
        valueClass: 'kpi-value--success',
        iconClass: 'kpi-icon--success',
        iconPath: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.759 1.077M9 20a9 9 0 1118 0 9 9 0 01-18 0z',
        navigationTarget: '/view/cas/001/a'
    },
    {
        id: 'ar-overdue',
        labelKey: 'HOM001_23',
        value: '89,5 tỷ',
        detailKey: 'HOM001_26',
        footerKey: 'HOM001_27',
        variant: 'warning',
        valueClass: 'kpi-value--warning',
        iconClass: 'kpi-icon--warning',
        iconPath: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4',
        navigationTarget: '/view/apa/001/a'
    },
    {
        id: 'ap-due-7d',
        labelKey: 'HOM001_28',
        value: '12,3 tỷ',
        detailKey: 'HOM001_30',
        variant: 'info',
        valueClass: 'kpi-value--info',
        iconClass: 'kpi-icon--info',
        iconPath: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.759 1.077M9 20a9 9 0 1118 0 9 9 0 01-18 0z',
        navigationTarget: '/view/cas/001/a'
    },
    {
        id: 'icr',
        labelKey: 'HOM001_31',
        value: '2,1x',
        detailKey: 'HOM001_32',
        variant: 'primary',
        valueClass: 'kpi-value--primary',
        iconClass: 'kpi-icon--primary',
        iconPath: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6',
        navigationTarget: '/view/cfo/001/a'
    },
    {
        id: 'ccc',
        labelKey: 'HOM001_33',
        value: '45',
        detailKey: 'HOM001_35',
        variant: 'neutral',
        iconClass: 'kpi-icon--neutral',
        iconPath: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
        navigationTarget: '/view/cfo/001/a'
    },
    {
        id: 'dscr',
        labelKey: 'HOM001_36',
        value: '1,8x',
        detailKey: 'HOM001_40',
        footerKey: 'HOM001_37',
        variant: 'warning',
        valueClass: 'kpi-value--warning',
        iconClass: 'kpi-icon--warning',
        iconPath: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z',
        navigationTarget: '/view/cfn/002/a'
    }
])

// Mini 12M Table Data
export interface QuarterlyMetric {
    period: string
    roePercentage: number
    dsoDays: number
    cccDays: number
    cashAmount: number
    isCurrent: boolean
    isForecast?: boolean
}

export const quarterlyMetrics = ref<QuarterlyMetric[]>([
    {period: '2025-Q4', roePercentage: 12.5, dsoDays: 22, cccDays: 45, cashAmount: 145.3, isCurrent: false},
    {period: '2026-Q1', roePercentage: 13.1, dsoDays: 20, cccDays: 42, cashAmount: 152.1, isCurrent: false},
    {period: '2026-Q2', roePercentage: 12.8, dsoDays: 21, cccDays: 44, cashAmount: 148.7, isCurrent: false},
    {period: '2026-Q3', roePercentage: 13.3, dsoDays: 19, cccDays: 41, cashAmount: 154.23, isCurrent: true},
    {period: '2026-Q4', roePercentage: 14.0, dsoDays: 18, cccDays: 39, cashAmount: 160.5, isCurrent: false, isForecast: true}
])

// Decision Alerts (RIGHT PANE - PRIMARY)
export interface AlertItem {
    id: string
    severity: 'critical' | 'warn' | 'info'
    titleKey: string
    messageKey: string
    sourceKey?: string
    actionKey: string
    targetScreen: string
}

export const alerts = ref<AlertItem[]>([
    {
        id: 'cash-shortfall',
        severity: 'critical',
        titleKey: 'HOM001_62',
        messageKey: 'HOM001_63',
        sourceKey: 'HOM001_64',
        actionKey: 'HOM001_69',
        targetScreen: '/view/cas/002/a'
    },
    {
        id: 'covenant-headroom',
        severity: 'warn',
        titleKey: 'HOM001_65',
        messageKey: 'HOM001_66',
        actionKey: 'HOM001_70',
        targetScreen: '/view/cfn/002/a'
    }
])

// Shortcuts Strip (Z-AUX)
export interface ShortcutItem {
    id: string
    icon: string
    labelKey: string
    targetScreen: string
}

export const shortcuts = ref<ShortcutItem[]>([
    {id: 'cas001', icon: '💰', labelKey: 'HOM001_75', targetScreen: '/view/cas/001/a'},
    {id: 'apa001', icon: '📈', labelKey: 'HOM001_76', targetScreen: '/view/apa/001/a'},
    {id: 'cfn001', icon: '🔍', labelKey: 'HOM001_72', targetScreen: '/view/cfn/001/a'},
    {id: 'tsx001', icon: '📊', labelKey: 'HOM001_73', targetScreen: '/view/tsx/001/a'},
    {id: 'tsx002', icon: '📊', labelKey: 'HOM001_73', targetScreen: '/view/tsx/001/a'},
    {id: 'frm001', icon: 'ƒ', labelKey: 'HOM001_74', targetScreen: '/view/frm/001/a'},
    {id: 'dat001', icon: '📁', labelKey: 'HOM001_77', targetScreen: '/view/dat/001/a'},
    {id: 'gov001', icon: '⚙', labelKey: 'HOM001_78', targetScreen: '/view/gov/001/a'}
])

// Chart Data (Portfolio vs Benchmark)
export const portfolioPoints = computed(() => {
    // Points for: 2025-Q4, 2026-Q1, 2026-Q2, 2026-Q3, 2026-Q4
    // Cash: 145.3, 152.1, 148.7, 154.23, 160.5 (billion)
    // Chart: 400x200, Y inverted (0=top), max ~170, min ~140
    // Y = 200 - ((value - 140) / 30 * 200)
    const values = [145.3, 152.1, 148.7, 154.23, 160.5]
    return values.map((v, i) => {
        const x = 25 + i * 75
        const y = 200 - ((v - 140) / 30 * 180)
        return `${x},${y}`
    }).join(' ')
})

export const benchmarkPoints = computed(() => {
    // Benchmark target: 150, 155, 160, 165, 170
    const values = [150, 155, 160, 165, 170]
    return values.map((v, i) => {
        const x = 25 + i * 75
        const y = 200 - ((v - 140) / 30 * 180)
        return `${x},${y}`
    }).join(' ')
})

// Format helpers
export function formatCashAmount(value: number): string {
    if (value >= 1000) {
        return `${(value / 1000).toFixed(2)} T`
    }
    return `${value.toFixed(1)} B`
}

export function navigateTo(path: string) {
    const router = (window as any).__VUE_ROUTER__
    if (router) {
        router.push(path)
    } else {
        // Fallback for prototype
        console.log('Navigate to:', path)
    }
}

export function navigateToCf002() {
    navigateTo('/view/cas/002/a')
}

export function navigateToKpi(target: string) {
    navigateTo(target)
}

// Load Data
export async function loadData() {
    screenState.value = 'LOADING'
    await new Promise(r => setTimeout(r, 500))
    screenState.value = 'LOADED'
}

export function onPeriodChange() {
    loadData()
}

// Period change handler
watch(selectedPeriod, () => {
    loadData()
}, {immediate: false})