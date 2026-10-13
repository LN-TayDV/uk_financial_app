/**
 * Screen Registry - VERIFIED from .claude/screens directory
 *
 * Convention:
 * - Module path: view/{context}/{number}/{variant}
 * - Screen ID: {CONTEXT}{NUMBER}{SECTION} (NO dashes, uppercase)
 *
 * Examples:
 * - ACC001 -> view/acc/001/a
 * - SYS101 -> view/sys/101/a
 * - PFL002B -> view/pfl/002/b
 */

// Screen metadata interface
export interface ScreenMeta {
    id: string              // Screen ID: ACC001, SYS101, etc.
    modulePath: string      // Module path: view/acc/001/a
    htmlSource: string       // Source HTML: .claude/screens/ACC/001/a/acc-001.html
    title: string            // Screen title from HTML title tag
    requiresAuth: boolean
}

// All VERIFIED screens from .claude/screens
export const SCREENS: ScreenMeta[] = [
    // ACC - Accounts / Cash Flow
    {
        id: 'ACC001',
        modulePath: 'view/acc/001/a',
        htmlSource: 'ACC/001/a/acc-001.html',
        title: 'Chi tiết Dòng tiền & Thanh khoản',
        requiresAuth: true
    },
    {
        id: 'ACC002',
        modulePath: 'view/acc/002/a',
        htmlSource: 'ACC/002/a/acc-002.html',
        title: 'Chi tiết tài khoản',
        requiresAuth: true
    },
    {
        id: 'ACC002B',
        modulePath: 'view/acc/002/b',
        htmlSource: 'ACC/002/b/acc-002b.html',
        title: 'Nạp tiền (Modal)',
        requiresAuth: true
    },
    {
        id: 'ACC002C',
        modulePath: 'view/acc/002/c',
        htmlSource: 'ACC/002/c/acc-002c.html',
        title: 'Rút tiền (Modal)',
        requiresAuth: true
    },
    {
        id: 'ACC003',
        modulePath: 'view/acc/003/a',
        htmlSource: 'ACC/003/a/acc-003.html',
        title: 'Xuất báo cáo dòng tiền',
        requiresAuth: true
    },
    {
        id: 'ACC005',
        modulePath: 'view/acc/005/a',
        htmlSource: 'ACC/005/a/acc-005.html',
        title: 'Danh mục mã mô tả dòng tiền',
        requiresAuth: true
    },
    {
        id: 'ACC101',
        modulePath: 'view/acc/101/a',
        htmlSource: 'ACC/101/a/acc-101.html',
        title: 'Cài đặt tài khoản',
        requiresAuth: true
    },
    {
        id: 'ACC102',
        modulePath: 'view/acc/102/a',
        htmlSource: 'ACC/102/a/acc-102.html',
        title: 'Chi tiết giao dịch',
        requiresAuth: true
    },

    // ANL - Analytics
    {
        id: 'ANL001',
        modulePath: 'view/anl/001/a',
        htmlSource: 'ANL/001/a/anl-001.html',
        title: 'Portfolio Analytics Dashboard',
        requiresAuth: true
    },
    {
        id: 'ANL002',
        modulePath: 'view/anl/002/a',
        htmlSource: 'ANL/002/a/anl-002.html',
        title: 'Rebalance Portfolio',
        requiresAuth: true
    },

    // APA - Approval
    {
        id: 'APA001',
        modulePath: 'view/apa/001/a',
        htmlSource: 'APA/001/a/apa-001.html',
        title: 'Phân tích Phải thu & Tín dụng',
        requiresAuth: true
    },
    {
        id: 'APA002',
        modulePath: 'view/apa/002/a',
        htmlSource: 'APA/002/a/apa-002.html',
        title: 'Phân tích Phải trả & Thanh toán',
        requiresAuth: true
    },
    {
        id: 'APA003',
        modulePath: 'view/apa/003/a',
        htmlSource: 'APA/003/a/apa-003.html',
        title: 'Ghi nhận & Đối soát Thu',
        requiresAuth: true
    },
    {
        id: 'APA101',
        modulePath: 'view/apa/101/a',
        htmlSource: 'APA/101/a/apa-101.html',
        title: 'Hạn mức tín dụng & Kỳ hạn',
        requiresAuth: true
    },
    {
        id: 'APA102',
        modulePath: 'view/apa/102/a',
        htmlSource: 'APA/102/a/apa-102.html',
        title: 'Cấu hình APAR',
        requiresAuth: true
    },

    // CAS - Cash Management
    {
        id: 'CAS001',
        modulePath: 'view/cas/001/a',
        htmlSource: 'CAS/001/a/cas-001.html',
        title: 'Bảng điều khiển Dòng tiền',
        requiresAuth: true
    },
    {
        id: 'CAS002',
        modulePath: 'view/cas/002/a',
        htmlSource: 'CAS/002/a/cas-002.html',
        title: 'Dự báo Dòng tiền',
        requiresAuth: true
    },
    {
        id: 'CAS003',
        modulePath: 'view/cas/003/a',
        htmlSource: 'CAS/003/a/cas-003.html',
        title: 'Báo cáo Lưu chuyển Tiền tệ (B03)',
        requiresAuth: true
    },
    {
        id: 'CAS101',
        modulePath: 'view/cas/101/a',
        htmlSource: 'CAS/101/a/cas-101.html',
        title: 'Cấu hình Nguồn dữ liệu Dòng tiền',
        requiresAuth: true
    },
    {
        id: 'CAS102',
        modulePath: 'view/cas/102/a',
        htmlSource: 'CAS/102/a/cas-102.html',
        title: 'Kịch bản Dự báo Dòng tiền',
        requiresAuth: true
    },

    // CFN - Cash Flow
    {
        id: 'CFN001',
        modulePath: 'view/cfn/001/a',
        htmlSource: 'CFN/001/a/cfn-001.html',
        title: 'Phân tích Dupont (ROE)',
        requiresAuth: true
    },
    {
        id: 'CFN002',
        modulePath: 'view/cfn/002/a',
        htmlSource: 'CFN/002/a/cfn-002.html',
        title: 'Đánh giá Sức khỏe Tài chính (Z-Score)',
        requiresAuth: true
    },
    {
        id: 'CFN003',
        modulePath: 'view/cfn/003/a',
        htmlSource: 'CFN/003/a/cfn-003.html',
        title: 'Thẩm định Dự án Đầu tư',
        requiresAuth: true
    },
    {
        id: 'CFN004',
        modulePath: 'view/cfn/004/a',
        htmlSource: 'CFN/004/a/cfn-004.html',
        title: 'Bước Chỉ huy Chiến lược',
        requiresAuth: true
    },
    {
        id: 'CFN101',
        modulePath: 'view/cfn/101/a',
        htmlSource: 'CFN/101/a/cfn-101.html',
        title: 'Tham số WACC & CAPM',
        requiresAuth: true
    },
    {
        id: 'CFN102',
        modulePath: 'view/cfn/102/a',
        htmlSource: 'CFN/102/a/cfn-102.html',
        title: 'Cam kết Tín dụng (Covenant)',
        requiresAuth: true
    },

    // DAT - Data Management
    {
        id: 'DAT001',
        modulePath: 'view/dat/001/a',
        htmlSource: 'DAT/001/a/dat-001.html',
        title: 'Trung tâm & Ma trận sẵn sàng dữ liệu',
        requiresAuth: true
    },
    {
        id: 'DAT002',
        modulePath: 'view/dat/002/a',
        htmlSource: 'DAT/002/a/dat-002.html',
        title: 'Bộ BCTC (B01 / B02 / B03)',
        requiresAuth: true
    },
    {
        id: 'DAT003',
        modulePath: 'view/dat/003/a',
        htmlSource: 'DAT/003/a/dat-003.html',
        title: 'Tiền mặt & Sao kê ngân hàng',
        requiresAuth: true
    },
    {
        id: 'DAT004',
        modulePath: 'view/dat/004/a',
        htmlSource: 'DAT/004/a/dat-004.html',
        title: 'Công nợ mở (Phải thu / Phải trả)',
        requiresAuth: true
    },
    {
        id: 'DAT005',
        modulePath: 'view/dat/005/a',
        htmlSource: 'DAT/005/a/dat-005.html',
        title: 'Giả định vận hành phục vụ dự báo',
        requiresAuth: true
    },
    {
        id: 'DAT006',
        modulePath: 'view/dat/006/a',
        htmlSource: 'DAT/006/a/dat-006.html',
        title: 'Nạp lịch sử đa kỳ (bulk)',
        requiresAuth: true
    },
    {
        id: 'DAT101',
        modulePath: 'view/dat/101/a',
        htmlSource: 'DAT/101/a/dat-101.html',
        title: 'Kết nối nguồn & lịch nhập',
        requiresAuth: true
    },
    {
        id: 'DAT102',
        modulePath: 'view/dat/102/a',
        htmlSource: 'DAT/102/a/dat-102.html',
        title: 'Mapping chỉ tiêu & quy tắc validate',
        requiresAuth: true
    },
    {
        id: 'DAT103',
        modulePath: 'view/dat/103/a',
        htmlSource: 'DAT/103/a/dat-103.html',
        title: 'Ngưỡng stale & cảnh báo thiếu field',
        requiresAuth: true
    },

    // FRM - Form Management
    {
        id: 'FRM001',
        modulePath: 'view/frm/001/a',
        htmlSource: 'FRM/001/a/frm-001.html',
        title: 'Thư viện Công thức',
        requiresAuth: true
    },
    {
        id: 'FRM002',
        modulePath: 'view/frm/002/a',
        htmlSource: 'FRM/002/a/frm-002.html',
        title: 'Soạn thảo Công thức',
        requiresAuth: true
    },
    {
        id: 'FRM101',
        modulePath: 'view/frm/101/a',
        htmlSource: 'FRM/101/a/frm-101.html',
        title: 'Quản lý Biến số Hệ thống',
        requiresAuth: true
    },
    {
        id: 'FRM102',
        modulePath: 'view/frm/102/a',
        htmlSource: 'FRM/102/a/frm-102.html',
        title: 'Môi trường Kiểm thử Công thức',
        requiresAuth: true
    },

    // GOV - Governance
    {
        id: 'GOV001',
        modulePath: 'view/gov/001/a',
        htmlSource: 'GOV/001/a/gov-001.html',
        title: 'Chốt kỳ báo cáo',
        requiresAuth: true
    },

    // HOM - Home
    {
        id: 'HOM001',
        modulePath: 'view/hom/001/a',
        htmlSource: 'HOM/001/a/hom-001.html',
        title: 'Trung tâm Ra quyết định Tài chính',
        requiresAuth: true
    },

    // ORD - Orders
    {
        id: 'ORD001',
        modulePath: 'view/ord/001/a',
        htmlSource: 'ORD/001/a/ord-001.html',
        title: 'Danh sách lệnh',
        requiresAuth: true
    },
    {
        id: 'ORD002',
        modulePath: 'view/ord/002/a',
        htmlSource: 'ORD/002/a/ord-002.html',
        title: 'Chi tiết lệnh',
        requiresAuth: true
    },
    {
        id: 'ORD002B',
        modulePath: 'view/ord/002/b',
        htmlSource: 'ORD/002/b/ord-002b.html',
        title: 'Create Order Modal',
        requiresAuth: true
    },

    // PFL - Portfolio
    {
        id: 'PFL001',
        modulePath: 'view/pfl/001/a',
        htmlSource: 'PFL/001/a/pfl-001.html',
        title: 'Danh sách danh mục đầu tư',
        requiresAuth: true
    },
    {
        id: 'PFL002',
        modulePath: 'view/pfl/002/a',
        htmlSource: 'PFL/002/a/pfl-002.html',
        title: 'Chi tiết danh mục đầu tư',
        requiresAuth: true
    },
    {
        id: 'PFL002B',
        modulePath: 'view/pfl/002/b',
        htmlSource: 'PFL/002/b/pfl-002b.html',
        title: 'Tạo/Sửa danh mục (Modal)',
        requiresAuth: true
    },
    {
        id: 'PFL002C',
        modulePath: 'view/pfl/002/c',
        htmlSource: 'PFL/002/c/pfl-002c.html',
        title: 'Positions Tab',
        requiresAuth: true
    },
    {
        id: 'PFL002D',
        modulePath: 'view/pfl/002/d',
        htmlSource: 'PFL/002/d/pfl-002d.html',
        title: 'Transactions Tab',
        requiresAuth: true
    },

    // SEC - Securities
    {
        id: 'SEC001',
        modulePath: 'view/sec/001/a',
        htmlSource: 'SEC/001/a/sec-001.html',
        title: 'Tìm kiếm chứng khoán',
        requiresAuth: true
    },
    {
        id: 'SEC002',
        modulePath: 'view/sec/002/a',
        htmlSource: 'SEC/002/a/sec-002.html',
        title: 'Chi tiết chứng khoán',
        requiresAuth: true
    },
    {
        id: 'SEC002B',
        modulePath: 'view/sec/002/b',
        htmlSource: 'SEC/002/b/sec-002b.html',
        title: 'Biểu đồ Giá (Chart Tab)',
        requiresAuth: true
    },
    {
        id: 'SEC003',
        modulePath: 'view/sec/003/a',
        htmlSource: 'SEC/003/a/sec-003.html',
        title: 'Watchlist',
        requiresAuth: true
    },

    // SET - Settings
    {
        id: 'SET001',
        modulePath: 'view/set/001/a',
        htmlSource: 'SET/001/a/set-001.html',
        title: 'Cài đặt Chung',
        requiresAuth: true
    },
    {
        id: 'SET001B',
        modulePath: 'view/set/001/b',
        htmlSource: 'SET/001/b/set-001b.html',
        title: 'Profile Tab (Hồ sơ)',
        requiresAuth: true
    },
    {
        id: 'SET001C',
        modulePath: 'view/set/001/c',
        htmlSource: 'SET/001/c/set-001c.html',
        title: 'Notifications Tab (Thông báo)',
        requiresAuth: true
    },
    {
        id: 'SET001D',
        modulePath: 'view/set/001/d',
        htmlSource: 'SET/001/d/set-001d.html',
        title: 'Security Tab (Bảo mật)',
        requiresAuth: true
    },

    // SYS - System
    {
        id: 'SYS101',
        modulePath: 'view/sys/101/a',
        htmlSource: 'SYS/101/a/sys-101.html',
        title: 'Doanh nghiệp & chuẩn BCTC',
        requiresAuth: true
    },
    {
        id: 'SYS102',
        modulePath: 'view/sys/102/a',
        htmlSource: 'SYS/102/a/sys-102.html',
        title: 'Thuế suất mô hình',
        requiresAuth: true
    },
    {
        id: 'SYS103',
        modulePath: 'view/sys/103/a',
        htmlSource: 'SYS/103/a/sys-103.html',
        title: 'Tài khoản ngân hàng',
        requiresAuth: true
    },
    {
        id: 'SYS104',
        modulePath: 'view/sys/104/a',
        htmlSource: 'SYS/104/a/sys-104.html',
        title: 'Phân quyền màn hình',
        requiresAuth: true
    },
    {
        id: 'SYS105',
        modulePath: 'view/sys/105/a',
        htmlSource: 'SYS/105/a/sys-105.html',
        title: 'Kỳ phân tích & báo cáo',
        requiresAuth: true
    },
    {
        id: 'SYS106',
        modulePath: 'view/sys/106/a',
        htmlSource: 'SYS/106/a/sys-106.html',
        title: 'Cài đặt ngôn ngữ',
        requiresAuth: true
    },
    {
        id: 'SYS107',
        modulePath: 'view/sys/107/a',
        htmlSource: 'SYS/107/a/sys-107.html',
        title: 'Khôi phục dữ liệu',
        requiresAuth: true
    },

    // TAX - Tax
    {
        id: 'TAX001',
        modulePath: 'view/tax/001/a',
        htmlSource: 'TAX/001/a/tax-001.html',
        title: 'Quản lý thuế',
        requiresAuth: true
    },
    {
        id: 'TAX002',
        modulePath: 'view/tax/002/a',
        htmlSource: 'TAX/002/a/tax-002.html',
        title: 'Báo cáo thuế',
        requiresAuth: true
    },

    // TSX - Transaction
    {
        id: 'TSX001',
        modulePath: 'view/tsx/001/a',
        htmlSource: 'TSX/001/a/tsx-001.html',
        title: 'Workspace Đa kỳ (bảng × chart)',
        requiresAuth: true
    },
    {
        id: 'TSX001B',
        modulePath: 'view/tsx/001/b',
        htmlSource: 'TSX/001/b/tsx-001b.html',
        title: 'Workspace Multi-Currency Tab',
        requiresAuth: true
    },
    {
        id: 'TSX001C',
        modulePath: 'view/tsx/001/c',
        htmlSource: 'TSX/001/c/tsx-001c.html',
        title: 'Workspace Export Tab',
        requiresAuth: true
    },
    {
        id: 'TSX002',
        modulePath: 'view/tsx/002/a',
        htmlSource: 'TSX/002/a/tsx-002.html',
        title: 'Ma trận chỉ tiêu × kỳ (heatmap)',
        requiresAuth: true
    },
    {
        id: 'TSX002B',
        modulePath: 'view/tsx/002/b',
        htmlSource: 'TSX/002/b/tsx-002b.html',
        title: 'Workspace Multi-Currency Tab',
        requiresAuth: true
    },
    {
        id: 'TSX003',
        modulePath: 'view/tsx/003/a',
        htmlSource: 'TSX/003/a/tsx-003.html',
        title: 'So sánh kỳ & YoY / TTM / CAGR',
        requiresAuth: true
    },
    {
        id: 'TSX101',
        modulePath: 'view/tsx/101/a',
        htmlSource: 'TSX/101/a/tsx-101.html',
        title: 'Cặp & bộ metric yêu thích',
        requiresAuth: true
    },
    {
        id: 'TSX102',
        modulePath: 'view/tsx/102/a',
        htmlSource: 'TSX/102/a/tsx-102.html',
        title: 'Đối soát Giao dịch & Chu kỳ',
        requiresAuth: true
    },

    // UID - User Interface Design
    {
        id: 'UID001',
        modulePath: 'view/uid/001/a',
        htmlSource: 'UID/001/a/uid-001.html',
        title: 'Panel giải thích KPI',
        requiresAuth: false
    },
    {
        id: 'UID002',
        modulePath: 'view/uid/002/a',
        htmlSource: 'UID/002/a/uid-002.html',
        title: 'Bộ chọn thời kỳ',
        requiresAuth: false
    },
]

// Helper functions
export function getScreenById(id: string): ScreenMeta | undefined {
    return SCREENS.find(s => s.id === id)
}

export function getScreensByContext(context: string): ScreenMeta[] {
    return SCREENS.filter(s => s.id.startsWith(context))
}

// Context grouping
export const CONTEXTS = {
    ACC: {label: 'Accounts / Cash Flow', screens: SCREENS.filter(s => s.id.startsWith('ACC'))},
    ANL: {label: 'Analytics', screens: SCREENS.filter(s => s.id.startsWith('ANL'))},
    APA: {label: 'Approval', screens: SCREENS.filter(s => s.id.startsWith('APA'))},
    CAS: {label: 'Cash Management', screens: SCREENS.filter(s => s.id.startsWith('CAS'))},
    CFN: {label: 'Cash Flow', screens: SCREENS.filter(s => s.id.startsWith('CFN'))},
    DAT: {label: 'Data Management', screens: SCREENS.filter(s => s.id.startsWith('DAT'))},
    FRM: {label: 'Form Management', screens: SCREENS.filter(s => s.id.startsWith('FRM'))},
    GOV: {label: 'Governance', screens: SCREENS.filter(s => s.id.startsWith('GOV'))},
    HOM: {label: 'Home', screens: SCREENS.filter(s => s.id.startsWith('HOM'))},
    ORD: {label: 'Orders', screens: SCREENS.filter(s => s.id.startsWith('ORD'))},
    PFL: {label: 'Portfolio', screens: SCREENS.filter(s => s.id.startsWith('PFL'))},
    SEC: {label: 'Securities', screens: SCREENS.filter(s => s.id.startsWith('SEC'))},
    SET: {label: 'Settings', screens: SCREENS.filter(s => s.id.startsWith('SET'))},
    SYS: {label: 'System', screens: SCREENS.filter(s => s.id.startsWith('SYS'))},
    TAX: {label: 'Tax', screens: SCREENS.filter(s => s.id.startsWith('TAX'))},
    TSX: {label: 'Transaction', screens: SCREENS.filter(s => s.id.startsWith('TSX'))},
    UID: {label: 'UI Design', screens: SCREENS.filter(s => s.id.startsWith('UID'))},
} as const

export type ContextKey = keyof typeof CONTEXTS
