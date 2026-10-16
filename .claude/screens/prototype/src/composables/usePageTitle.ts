import {watch} from 'vue'
import {currentLang} from './useLanguage'

// Screen title mapping - Vietnamese and English.
// This is the single source of truth for the browser tab (document.title) and
// for any screen that does not pass its own business title to ScreenTemplate.
const screenTitles: Record<string, { vi: string; en: string }> = {
    // HOM
    'HOM001A': {vi: 'Trung tâm Ra quyết định Tài chính', en: 'Financial Decision Center'},

    // PFL - Portfolio
    'PFL001A': {vi: 'Danh sách Danh mục Đầu tư', en: 'Portfolio List'},
    'PFL002A': {vi: 'Chi tiết Danh mục Đầu tư', en: 'Portfolio Detail'},
    'PFL002B': {vi: 'Tạo/Sửa Danh mục', en: 'Create/Edit Portfolio'},
    'PFL002C': {vi: 'Positions', en: 'Positions'},
    'PFL002D': {vi: 'Transactions', en: 'Transactions'},

    // SEC - Securities
    'SEC001A': {vi: 'Tìm kiếm Chứng khoán', en: 'Security Search'},
    'SEC002A': {vi: 'Chi tiết Chứng khoán', en: 'Security Detail'},
    'SEC002B': {vi: 'Biểu đồ Giá', en: 'Price Chart'},
    'SEC003A': {vi: 'Watchlist', en: 'Watchlist'},

    // ORD - Orders
    'ORD001A': {vi: 'Danh sách Lệnh', en: 'Order List'},
    'ORD002A': {vi: 'Chi tiết Lệnh', en: 'Order Detail'},
    'ORD002B': {vi: 'Tạo Lệnh Mới', en: 'Create Order'},

    // ACC - Accounts / Cash Flow
    'ACC001A': {vi: 'Dòng tiền & Thanh khoản', en: 'Cash Flow & Liquidity'},
    'ACC002A': {vi: 'Chi tiết Tài khoản', en: 'Account Detail'},
    'ACC002B': {vi: 'Nạp tiền', en: 'Deposit'},
    'ACC002C': {vi: 'Rút tiền', en: 'Withdraw'},
    'ACC003A': {vi: 'Xuất báo cáo Dòng tiền', en: 'Export Cash Flow Report'},
    'ACC005A': {vi: 'Danh mục Mã mô tả Dòng tiền', en: 'Cash Flow Code Catalog'},
    'ACC101A': {vi: 'Cài đặt Tài khoản', en: 'Account Settings'},
    'ACC102A': {vi: 'Chi tiết Giao dịch', en: 'Transaction Detail'},

    // ANL - Analytics
    'ANL001A': {vi: 'Phân tích Danh mục', en: 'Portfolio Analytics'},
    'ANL002A': {vi: 'Cân bằng lại Danh mục', en: 'Rebalance Portfolio'},

    // APA - Approval
    'APA001A': {vi: 'Phân tích Phải thu & Tuổi nợ', en: 'AR & Aging Analysis'},
    'APA002A': {vi: 'Phân tích Phải trả & Lịch đến hạn', en: 'AP & Due Schedule Analysis'},
    'APA003A': {vi: 'Ghi nhận & Đối soát Thu', en: 'AR Receipt & Reconciliation'},
    'APA101A': {vi: 'Hạn mức Tín dụng & Kỳ hạn', en: 'Credit Limit & Terms'},
    'APA102A': {vi: 'Cấu hình APAR', en: 'APAR Configuration'},

    // CAS - Cash
    'CAS001A': {vi: 'Bảng điều khiển Dòng tiền', en: 'Cash Flow Dashboard'},
    'CAS002A': {vi: 'Dự báo Dòng tiền', en: 'Cash Flow Forecast'},
    'CAS003A': {vi: 'Báo cáo Lưu chuyển Tiền tệ (B03)', en: 'Cash Flow Statement (B03)'},
    'CAS101A': {vi: 'Cấu hình Nguồn dữ liệu Dòng tiền', en: 'Cash Flow Data Source Config'},
    'CAS102A': {vi: 'Kịch bản Dự báo Dòng tiền', en: 'Forecast Scenarios'},

    // CFN - Cash Flow
    'CFN001A': {vi: 'Phân tích Dupont (ROE)', en: 'Dupont Analysis (ROE)'},
    'CFN002A': {vi: 'Đánh giá Sức khỏe Tài chính (Z-Score)', en: 'Financial Health (Z-Score)'},
    'CFN003A': {vi: 'Thẩm định Dự án Đầu tư', en: 'Investment Project Appraisal'},
    'CFN004A': {vi: 'Buồng Chỉ huy Chiến lược', en: 'Strategic Command Center'},
    'CFN101A': {vi: 'Tham số WACC & CAPM', en: 'WACC & CAPM Parameters'},
    'CFN102A': {vi: 'Cam kết Tín dụng (Covenant)', en: 'Credit Covenants'},

    // DAT - Data
    'DAT001A': {vi: 'Trung tâm & Ma trận Sẵn sàng Dữ liệu', en: 'Data Readiness Center & Matrix'},
    'DAT002A': {vi: 'Bộ BCTC (B01 / B02 / B03)', en: 'Financial Statements Set (B01/B02/B03)'},
    'DAT003A': {vi: 'Tiền mặt & Sao kê Ngân hàng', en: 'Cash & Bank Statements'},
    'DAT004A': {vi: 'Công nợ mở (Phải thu / Phải trả)', en: 'Open Receivables / Payables'},
    'DAT005A': {vi: 'Giả định Vận hành phục vụ Dự báo', en: 'Forecast Operating Assumptions'},
    'DAT006A': {vi: 'Nạp lịch sử Đa kỳ (bulk)', en: 'Bulk Multi-Period Import'},
    'DAT101A': {vi: 'Kết nối Nguồn & Lịch nạp', en: 'Data Source & Schedule Config'},
    'DAT102A': {vi: 'Mapping Chỉ tiêu & Quy tắc Validate', en: 'Metric Mapping & Validation Rules'},
    'DAT103A': {vi: 'Ngưỡng Stale & Cảnh báo Thiếu Field', en: 'Stale Thresholds & Missing Field Alerts'},

    // FRM - Forms
    'FRM001A': {vi: 'Thư viện Công thức', en: 'Formula Library'},
    'FRM002A': {vi: 'Soạn thảo Công thức', en: 'Formula Editor'},
    'FRM101A': {vi: 'Quản lý Biến số Hệ thống', en: 'System Variable Management'},
    'FRM102A': {vi: 'Môi trường Kiểm thử Công thức', en: 'Formula Test Environment'},

    // GOV - Governance
    'GOV001A': {vi: 'Chốt kỳ Báo cáo', en: 'Period Close Certification'},

    // SET - Settings
    'SET001A': {vi: 'Cài đặt chung', en: 'General Settings'},
    'SET001B': {vi: 'Profile', en: 'Profile'},
    'SET001C': {vi: 'Thông báo', en: 'Notifications'},
    'SET001D': {vi: 'Bảo mật', en: 'Security'},

    // SYS - System
    'SYS101A': {vi: 'Doanh nghiệp & Chế độ BCTC', en: 'Company & Accounting Regime'},
    'SYS102A': {vi: 'Thuế suất Mô hình (TNDN / VAT)', en: 'Model Tax Rates (CIT / VAT)'},
    'SYS103A': {vi: 'Tài khoản Ngân hàng (Nguồn thanh khoản)', en: 'Bank Accounts (Liquidity Sources)'},
    'SYS104A': {vi: 'Phân quyền Màn hình', en: 'Screen Permissions'},
    'SYS105A': {vi: 'Kỳ Phân tích & Báo cáo', en: 'Analysis & Reporting Periods'},
    'SYS106A': {vi: 'Cài đặt Locale', en: 'Locale Settings'},
    'SYS107A': {vi: 'Ngôn ngữ & Định dạng', en: 'Language & Formats'},

    // TAX - Tax
    'TAX001A': {vi: 'Quản lý Thuế', en: 'Tax Management'},
    'TAX002A': {vi: 'Báo cáo Thuế', en: 'Tax Reports'},

    // TSX - Transactions
    'TSX001A': {vi: 'Workspace Đa kỳ (Bảng × Chart)', en: 'Multi-Period Workspace (Table × Chart)'},
    'TSX001B': {vi: 'Workspace Multi-Currency', en: 'Multi-Currency Workspace'},
    'TSX001C': {vi: 'Workspace Export', en: 'Workspace Export'},
    'TSX002A': {vi: 'Ma trận Chỉ tiêu × Kỳ (Heatmap)', en: 'Metric × Period Matrix (Heatmap)'},
    'TSX002B': {vi: 'Heatmap Variance', en: 'Heatmap Variance'},
    'TSX003A': {vi: 'So sánh Kỳ & YoY / TTM / CAGR', en: 'Period Comparison & YoY / TTM / CAGR'},
    'TSX101A': {vi: 'Bộ Metric Yêu thích & Dải kỳ Mặc định', en: 'Favorite Metrics & Default Period Ranges'},
    'TSX102A': {vi: 'Period Spine & Horizon Hệ thống', en: 'Period Spine & System Horizon'},

    // UID - UI Design
    'UID001A': {vi: 'KPI Explain Panel', en: 'KPI Explain Panel'},
    'UID002A': {vi: 'Period Selector (Component)', en: 'Period Selector (Component)'},
}

/** Public API used by App.vue / main.ts. Kept for backward compatibility. */
export function setLocale(_locale: 'vi' | 'en') {
    // No-op: the single source of truth is now useLanguage.ts.
    // Locale changes go through setLanguage().
}

export function getScreenTitle(screenId: string): string {
    const title = screenTitles[screenId]
    if (!title) {
        return screenId.replace(/([A-Z]{3})(\d{3})([A-Z]?)/, '$1-$2$3')
    }
    return title[currentLang.value] || title.vi
}

function applyDocumentTitle(screenId: string | undefined) {
    if (!screenId || typeof document === 'undefined') return
    const base = getScreenTitle(screenId)
    // App brand suffix is part of brand identity, not screen identity.
    document.title = `${base} · Finora`
}

export function createPageTitleGuard(router: any) {
    let lastScreenId: string | undefined
    router.afterEach((to: any) => {
        const screenId = to.meta?.screenId as string | undefined
        lastScreenId = screenId
        applyDocumentTitle(screenId)
    })
    // Re-apply when language changes — same screen, different title.
    watch(currentLang, () => applyDocumentTitle(lastScreenId))
}

export function initPageTitle(router: any) {
    const currentRoute = router.currentRoute.value
    const screenId = currentRoute?.meta?.screenId as string | undefined
    applyDocumentTitle(screenId)
    createPageTitleGuard(router)
}
