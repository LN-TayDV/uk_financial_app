import {computed, ref} from 'vue'
import {currentLang, setLanguage} from '@/composables/useLanguage'

// ============================================================
// LAYER 1: I18N
// ============================================================
export const i18n = {
    vi: {
        'HOM001_1': 'Trung tâm Ra quyết định Tài chính',
        'HOM001_2': 'ABC',
        'HOM001_3': 'Công ty TNHH Đầu tư và Thương mại ABC',
        'HOM001_4': 'Kỳ',
        'HOM001_5': 'Chọn kỳ báo cáo',
        'HOM001_6': 'Nguyễn Văn A',
        'HOM001_7': 'mở menu',
        'HOM001_8': '✓ Đã chốt (22/09)',
        'HOM001_9': 'Chứng thực',
        'HOM001_10': 'Hành động cần thiết',
        'HOM001_11': 'Ngày',
        'HOM001_12': 'có thiếu',
        'HOM001_13': 'tỷ',
        'HOM001_14': 'vì các khoản dòng tiền đã bị khóa',
        'HOM001_15': 'Xử lý thiếu hụt tiền',
        'HOM001_16': '→',
        'HOM001_17': 'Xem chi tiết',
        'HOM001_18': 'Chỉ số tài chính',
        'HOM001_19': 'Tiền mặt',
        'HOM001_20': 'Đủ tiền cho các nợ cần trả',
        'HOM001_21': 'Chưa đủ để trả hết nợ hiện tại',
        'HOM001_22': 'Tiền mặt khả dụng hôm nay. Cần giữ ít nhất 120 tỷ để an toàn.',
        'HOM001_23': 'Khách chưa trả tiền',
        'HOM001_24': 'ngày',
        'HOM001_25': 'mục tiêu',
        'HOM001_26': 'Khách chưa trả tiền. Trung bình',
        'HOM001_27': 'ngày để thu được một khoản, cao hơn mục tiêu 20 ngày.',
        'HOM001_28': 'Công nợ cần trả trong 7 ngày',
        'HOM001_29': 'ngân sách',
        'HOM001_30': 'Phải trả trong 7 ngày tới. Chiếm 89% ngân sách, vẫn trong phạm vi an toàn.',
        'HOM001_31': 'Khả năng trả nợ',
        'HOM001_32': 'Đo lường khả năng trả các nợ ngắn hạn. Tài sản lưu động / Nợ phải trả =',
        'HOM001_33': 'Vòng quay tiền',
        'HOM001_34': 'Vòng quay tiền hoạt động: Thời gian thu tiền - thời gian trả tiền =',
        'HOM001_35': 'ngày. Mục tiêu ≤ 60 ngày.',
        'HOM001_36': 'Dòng bảo đảm vay',
        'HOM001_37': '10–25% (Cần theo dõi)',
        'HOM001_38': '≥ 25% (Tốt)',
        'HOM001_39': '< 10% (Nguy cơ vi phạm)',
        'HOM001_40': 'Khoảng trống còn lại trước khi vi phạm điều khoản vay. Cảnh báo khi dưới 25%.',
        'HOM001_41': 'trạng thái tốt',
        'HOM001_42': 'cảnh báo',
        'HOM001_43': 'nghiêm trọng',
        'HOM001_44': 'trạng thái bình thường',
        'HOM001_45': 'Bảng số liệu 12 tháng',
        'HOM001_46': 'Mỗi hàng là một kỳ',
        'HOM001_47': 'Kỳ',
        'HOM001_48': 'Lợi nhuận ròng (%)',
        'HOM001_49': 'Thời gian thu tiền trung bình (ngày)',
        'HOM001_50': 'Vòng quay (ngày)',
        'HOM001_51': 'Tiền (tỷ)',
        'HOM001_52': '(dự báo)',
        'HOM001_53': 'Bảng số liệu tài chính 12 tháng theo từng kỳ',
        'HOM001_54': 'Xu hướng tiền mặt 12 tháng',
        'HOM001_55': '━━ Số tiền thực tế có',
        'HOM001_56': '— — So với mục tiêu chuẩn',
        'HOM001_57': 'Câu hỏi: Số tiền thực có đang tăng so với mục tiêu không?',
        'HOM001_58': 'Đường đứt màu đỏ = ngày 25/08 đã vi phạm ngưỡng',
        'HOM001_59': 'Biểu đồ số tiền mặt thực tế so với mục tiêu',
        'HOM001_60': 'Biểu đồ xu hướng tiền mặt 4 kỳ',
        'HOM001_61': 'Cảnh báo cần hành động',
        'HOM001_62': '⚠ Thiếu tiền mặt',
        'HOM001_63': 'Ngày 25/08 đã vi phạm ngưỡng — công ty cần thêm 2,3 tỷ để trả hết nợ.',
        'HOM001_64': 'Từ hệ thống cảnh báo nợ phải thu',
        'HOM001_65': '⚠ Dòng bảo đảm vay còn thấp',
        'HOM001_66': 'Khoản bảo đảm vay còn 22% (cảnh báo ở 25%). Hãy hành động trước khi vi phạm cam kết vay.',
        'HOM001_67': '✓ Không có cảnh báo',
        'HOM001_68': 'Tất cả dữ liệu đã cập nhật mới (≤ 3 ngày). Báo cáo đã được chứng thực.',
        'HOM001_69': 'Xem chi tiết',
        'HOM001_70': 'Xem chi tiết',
        'HOM001_71': 'Truy cập nhanh:',
        'HOM001_72': '🔍 Lợi nhuận / Chi phí',
        'HOM001_73': '📊 Theo dõi nhiều kỳ',
        'HOM001_74': 'ƒ Công thức tài chính',
        'HOM001_75': '💰 Quản lý tiền mặt',
        'HOM001_76': '📈 Quản lý nợ phải thu',
        'HOM001_77': '📁 Nguồn số liệu',
        'HOM001_78': '⚙ Chứng thực số',
        'HOM001_79': 'Đang tải dữ liệu…',
        'HOM001_80': 'Không có cảnh báo nào cần hành động.',
        'HOM001_81': 'Chọn kỳ khác để kiểm tra.',
        'HOM001_82': 'Không thể tải dữ liệu. Vui lòng thử lại.',
        'HOM001_83': '🔄 Thử lại',
        'HOM001_84': '·',
        'HOM001_85': 'Đã chốt',
        'HOM001_86': '25/08 — Đã vi phạm',
        'HOM001_87': 'Đã khóa v1',
        'HOM001_88': 'Đã khóa v2',
        'HOM001_89': 'Tối ưu',
        'HOM001_90': '·',
        'HOM001_91': 'tỷ',
        'HOM001_92': 'Đã chọn',
        'HOM001_93': '. Biểu đồ sẽ cập nhật theo.',
        'HOM001_94': 'tỷ',
        'HOM001_95': 'HOM001: Ra quyết định + Trung tâm',
        'HOM001_96': 'Tổng tài sản',
        'HOM001_97': '↑ 5.2% so với tháng trước',
        'HOM001_98': 'Lợi nhuận tháng',
        'HOM001_99': '↑ 3.1% so với mục tiêu',
        'HOM001_100': 'Mức độ rủi ro',
        'HOM001_101': 'Trung bình',
        'HOM001_102': '↔ ổn định',
        'HOM001_103': 'Dòng tiền netto',
        'HOM001_104': '↑ 8.7% Q/Q',
        'HOM001_105': 'Đặt mục tiêu mới',
        'HOM001_106': 'Công nợ phải thu đã được thu hồi',
        'HOM001_107': 'Đã thu hồi 85% công nợ quá hạn từ khách hàng ABC',
        'HOM001_108': 'Hành động nhanh',
        'HOM001_109': 'Phân tích danh mục',
        'HOM001_110': 'Đánh giá hiệu suất và rủi ro danh mục đầu tư',
        'HOM001_111': 'Bắt đầu phân tích',
        'HOM001_112': 'Dự báo dòng tiền',
        'HOM001_113': 'Dự báo 13 tuần với các kịch bản khác nhau',
        'HOM001_114': 'Tạo dự báo',
        'HOM001_115': 'Quản lý rủi ro',
        'HOM001_116': 'Giám sát và kiểm soát rủi ro tài chính',
        'HOM001_117': 'Hoạt động gần đây',
        'HOM001_118': 'Xem tất cả',
        'HOM001_119': 'Đã cập nhật danh mục đầu tư "CSSB-001"',
        'HOM001_120': 'Thêm 500 triệu VND vào quỹ trái phiếu chính phủ',
        'HOM001_121': 'Đã tạo dự báo dòng tiền mới',
        'HOM001_122': 'Dự báo 13 tuần với kịch bản trung bình',
        'HOM001_123': 'Đã nhận cảnh báo rủi ro tỷ giá',
        'HOM001_124': 'Tỷ giá USD/VND biến động tăng hơn 0.5%',
        'HOM001_125': 'Khách chưa trả tiền',
        'HOM001_126': 'Trung bình 25 ngày để thu, cao hơn mục tiêu 20 ngày',
        'HOM001_127': 'Công nợ cần trả trong 7 ngày',
        'HOM001_128': 'Chiếm 89% ngân sách, trong phạm vi an toàn',
        'HOM001_129': 'Khả năng trả nợ',
        'HOM001_130': 'Tỷ lệ 2.1x',
        'HOM001_131': 'Vòng quay tiền',
        'HOM001_132': '45 ngày',
        'HOM001_133': 'Dòng bảo đảm vay',
        'HOM001_134': '1.8x',
    },
    en: {
        'HOM001_1': 'Financial Decision Center',
        'HOM001_2': 'ABC',
        'HOM001_3': 'ABC Investment and Trading Co., Ltd.',
        'HOM001_4': 'Period',
        'HOM001_5': 'Select reporting period',
        'HOM001_6': 'Nguyen Van A',
        'HOM001_7': 'open menu',
        'HOM001_8': '✓ Certified (22/09)',
        'HOM001_9': 'Certification',
        'HOM001_10': 'Action Required',
        'HOM001_11': 'Date',
        'HOM001_12': 'has shortfall',
        'HOM001_13': 'billion',
        'HOM001_14': 'due to locked cash flows',
        'HOM001_15': 'Handle Cash Shortfall',
        'HOM001_16': '→',
        'HOM001_17': 'View details',
        'HOM001_18': 'Financial Metrics',
        'HOM001_19': 'Cash',
        'HOM001_20': 'Sufficient for current payables',
        'HOM001_21': 'Insufficient for current payables',
        'HOM001_22': 'Available cash today. Keep at least 120B for safety.',
        'HOM001_23': 'Unpaid Customers',
        'HOM001_24': 'days',
        'HOM001_25': 'target',
        'HOM001_26': 'Unpaid customers. Average',
        'HOM001_27': 'days to collect, 20 days above target.',
        'HOM001_28': 'Payables Due in 7 Days',
        'HOM001_29': 'budget',
        'HOM001_30': 'Due in next 7 days. 89% of budget, within safe range.',
        'HOM001_31': 'Debt Service Ability',
        'HOM001_32': 'Measures ability to pay short-term debt. Current Assets / Current Liabilities =',
        'HOM001_33': 'Cash Conversion Cycle',
        'HOM001_34': 'Cash cycle: Collection period - Payment period =',
        'HOM001_35': 'days. Target ≤ 60 days.',
        'HOM001_36': 'Debt Service Coverage',
        'HOM001_37': '10–25% (Monitor)',
        'HOM001_38': '≥ 25% (Good)',
        'HOM001_39': '< 10% (Violation Risk)',
        'HOM001_40': 'Remaining headroom before covenant breach. Warning below 25%.',
        'HOM001_41': 'good status',
        'HOM001_42': 'warning',
        'HOM001_43': 'critical',
        'HOM001_44': 'normal status',
        'HOM001_45': '12-Month Data Table',
        'HOM001_46': 'Each row is a period',
        'HOM001_47': 'Period',
        'HOM001_48': 'Net Profit (%)',
        'HOM001_49': 'Average Collection Period (days)',
        'HOM001_50': 'Cash Cycle (days)',
        'HOM001_51': 'Cash (B)',
        'HOM001_52': '(forecast)',
        'HOM001_53': '12-Month Financial Data Table by Period',
        'HOM001_54': '12-Month Cash Trend',
        'HOM001_55': '━━ Actual Cash Balance',
        'HOM001_56': '— — vs Standard Target',
        'HOM001_57': 'Question: Is actual cash growing vs target?',
        'HOM001_58': 'Red dashed line = 25/08 breach date',
        'HOM001_59': 'Chart of actual vs target cash',
        'HOM001_60': '4-Period Cash Trend Chart',
        'HOM001_61': 'Alerts Requiring Action',
        'HOM001_62': '⚠ Cash Shortfall',
        'HOM001_63': '25/08 threshold breached — company needs additional 2.3B to cover payables.',
        'HOM001_64': 'From AR/AP alert system',
        'HOM001_65': '⚠ Low Debt Service Coverage',
        'HOM001_66': 'Debt coverage at 22% (warning at 25%). Act before covenant breach.',
        'HOM001_67': '✓ No Alerts',
        'HOM001_68': 'All data up to date (≤ 3 days). Report has been certified.',
        'HOM001_69': 'View details',
        'HOM001_70': 'View details',
        'HOM001_71': 'Quick Access:',
        'HOM001_72': '🔍 Profit / Expense',
        'HOM001_73': '📊 Multi-Period Tracking',
        'HOM001_74': 'ƒ Financial Formulas',
        'HOM001_75': '💰 Cash Management',
        'HOM001_76': '📈 AR Management',
        'HOM001_77': '📁 Data Sources',
        'HOM001_78': '⚙ Digital Certification',
        'HOM001_79': 'Loading data…',
        'HOM001_80': 'No alerts requiring action.',
        'HOM001_81': 'Check another period.',
        'HOM001_82': 'Unable to load data. Please retry.',
        'HOM001_83': '🔄 Retry',
        'HOM001_84': '·',
        'HOM001_85': 'Certified',
        'HOM001_86': '25/08 — Breached',
        'HOM001_87': 'Locked v1',
        'HOM001_88': 'Locked v2',
        'HOM001_89': 'Optimized',
        'HOM001_90': '·',
        'HOM001_91': 'B',
        'HOM001_92': 'Selected',
        'HOM001_93': '. Chart will update.',
        'HOM001_94': 'B',
        'HOM001_95': 'HOM001: Decision + Hub',
        'HOM001_96': 'Total Assets',
        'HOM001_97': '↑ 5.2% vs last month',
        'HOM001_98': 'Monthly Profit',
        'HOM001_99': '↑ 3.1% vs target',
        'HOM001_100': 'Risk Level',
        'HOM001_101': 'Medium',
        'HOM001_102': '↔ stable',
        'HOM001_103': 'Net Cash Flow',
        'HOM001_104': '↑ 8.7% Q/Q',
        'HOM001_105': 'Set New Target',
        'HOM001_106': 'Accounts Receivable Collected',
        'HOM001_107': 'Recovered 85% of overdue receivables from ABC customer',
        'HOM001_108': 'Quick Actions',
        'HOM001_109': 'Portfolio Analysis',
        'HOM001_110': 'Evaluate portfolio performance and risk',
        'HOM001_111': 'Start Analysis',
        'HOM001_112': 'Cash Flow Forecast',
        'HOM001_113': '13-week forecast with various scenarios',
        'HOM001_114': 'Create Forecast',
        'HOM001_115': 'Risk Management',
        'HOM001_116': 'Monitor and control financial risk',
        'HOM001_117': 'Recent Activity',
        'HOM001_118': 'View All',
        'HOM001_119': 'Updated investment portfolio "CSSB-001"',
        'HOM001_120': 'Added 500 million VND to government bond fund',
        'HOM001_121': 'Created new cash flow forecast',
        'HOM001_122': '13-week forecast with baseline scenario',
        'HOM001_123': 'Received FX rate risk alert',
        'HOM001_124': 'USD/VND rate fluctuated beyond 0.5%',
        'HOM001_125': 'Unpaid Customers',
        'HOM001_126': 'Average 25 days to collect, 5 days above target',
        'HOM001_127': 'Payables Due in 7 Days',
        'HOM001_128': '89% of budget, within safe range',
        'HOM001_129': 'Debt Service Ability',
        'HOM001_130': '2.1x',
        'HOM001_131': 'Cash Conversion Cycle',
        'HOM001_132': '45 days',
        'HOM001_133': 'Debt Service Coverage',
        'HOM001_134': '1.8x',
    }
}

// Use shared language store so that changes in AppHeader propagate to screens
// currentLang is imported from useLanguage at the top of this file
const langMap = computed(() => {
    const lang = currentLang.value
    const langData = i18n[lang]
    return (key: string): string => langData?.[key as keyof typeof langData] || key
})

export function t(key: string): string {
    return langMap.value(key)
}

export function setLang(lang: 'vi' | 'en') {
    // Delegate to shared language store (singleton in useLanguage.ts).
    setLanguage(lang)
}

// ============================================================
// LAYER 2: STATE
// ============================================================
export const screenState = ref<'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR'>('INITIAL')
export const toastMessage = ref('')
export const toastType = ref<'success' | 'error'>('success')
export const showToast = ref(false)

export function showToastMsg(msg: string, type: 'success' | 'error' = 'success') {
    toastMessage.value = msg
    toastType.value = type
    showToast.value = true
    setTimeout(() => {
        showToast.value = false
    }, 3000)
}

// Mock data for the home screen
export interface KpiMetric {
    id: string
    labelKey: string
    value: string
    icon: string
    footerKey?: string
    valueClass?: string
}

export const kpiMetrics = ref<KpiMetric[]>([
    {
        id: '1',
        labelKey: 'HOM001_96',
        value: '1,250,000,000 VND',
        icon: '◫',
        footerKey: 'HOM001_97',
        valueClass: 'kpi-value'
    },
    {
        id: '2',
        labelKey: 'HOM001_98',
        value: '+12.5%',
        icon: '◷',
        footerKey: 'HOM001_99',
        valueClass: 'kpi-value--success'
    },
    {
        id: '3',
        labelKey: 'HOM001_100',
        value: 'Trung bình',
        icon: '⚠',
        footerKey: 'HOM001_102',
        valueClass: 'kpi-value--warning'
    },
    {
        id: '4',
        labelKey: 'HOM001_103',
        value: '85,000,000 VND',
        icon: '💰',
        footerKey: 'HOM001_104',
        valueClass: 'kpi-value'
    }
])

export interface AlertItem {
    id: string
    type: 'warning' | 'success' | 'info'
    titleKey: string
    messageKey: string
    sourceKey?: string
    actions: { labelKey: string; variant: 'primary' | 'secondary'; nav?: string }[]
}

export const alerts = ref<AlertItem[]>([
    {
        id: '1',
        type: 'warning',
        titleKey: 'HOM001_62',
        messageKey: 'HOM001_63',
        sourceKey: 'HOM001_64',
        actions: [{labelKey: 'HOM001_69', variant: 'secondary'}, {
            labelKey: 'HOM001_105',
            variant: 'primary',
            nav: '/view/cfn/002/a'
        }]
    },
    {
        id: '2',
        type: 'success',
        titleKey: 'HOM001_106',
        messageKey: 'HOM001_107',
        actions: [{labelKey: 'HOM001_70', variant: 'primary'}]
    }
])

export interface QuickAction {
    id: string
    icon: string
    titleKey: string
    descKey: string
    buttonLabelKey: string
    buttonVariant: 'primary' | 'success' | 'warning'
    navPath: string
}

export const quickActions = ref<QuickAction[]>([
    {
        id: '1',
        icon: '📊',
        titleKey: 'HOM001_109',
        descKey: 'HOM001_110',
        buttonLabelKey: 'HOM001_111',
        buttonVariant: 'primary',
        navPath: '/view/anl/001/a'
    },
    {
        id: '2',
        icon: '📈',
        titleKey: 'HOM001_112',
        descKey: 'HOM001_113',
        buttonLabelKey: 'HOM001_114',
        buttonVariant: 'success',
        navPath: '/view/cas/002/a'
    },
    {
        id: '3',
        icon: '⚠',
        titleKey: 'HOM001_115',
        descKey: 'HOM001_116',
        buttonLabelKey: 'HOM001_115',
        buttonVariant: 'warning',
        navPath: '/view/anl/002/a'
    }
])

export interface ActivityItem {
    id: string
    time: string
    icon: string
    iconBg: string
    iconColor: string
    titleKey: string
    descKey: string
}

export const recentActivities = ref<ActivityItem[]>([
    {
        id: '1',
        time: '10:30',
        icon: '📊',
        iconBg: 'var(--primary-bg)',
        iconColor: 'var(--primary)',
        titleKey: 'HOM001_119',
        descKey: 'HOM001_120'
    },
    {
        id: '2',
        time: '09:15',
        icon: '📈',
        iconBg: 'var(--success-bg)',
        iconColor: 'var(--success)',
        titleKey: 'HOM001_121',
        descKey: 'HOM001_122'
    },
    {
        id: '3',
        time: '08:45',
        icon: '⚠',
        iconBg: 'var(--warning-bg)',
        iconColor: 'var(--warning)',
        titleKey: 'HOM001_123',
        descKey: 'HOM001_124'
    }
])

export async function loadData() {
    screenState.value = 'LOADING'
    await new Promise(r => setTimeout(r, 300))
    screenState.value = 'LOADED'
}

export function dismissAlert(alertId: string) {
    const idx = alerts.value.findIndex(a => a.id === alertId)
    if (idx !== -1) alerts.value.splice(idx, 1)
    if (alerts.value.length === 0) {
        showToastMsg(t('HOM001_80'), 'success')
    }
}

