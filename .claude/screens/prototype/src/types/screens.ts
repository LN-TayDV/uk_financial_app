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
        title: 'Quản lý Tài khoản',
        requiresAuth: true
    },
    {
        id: 'ACC002B',
        modulePath: 'view/acc/002/b',
        htmlSource: 'ACC/002/b/acc-002b.html',
        title: 'Quản lý Tài khoản B',
        requiresAuth: true
    },
    {
        id: 'ACC002C',
        modulePath: 'view/acc/002/c',
        htmlSource: 'ACC/002/c/acc-002c.html',
        title: 'Quản lý Tài khoản C',
        requiresAuth: true
    },
    {
        id: 'ACC003',
        modulePath: 'view/acc/003/a',
        htmlSource: 'ACC/003/a/acc-003.html',
        title: 'Xuất báo cáo',
        requiresAuth: true
    },
    {
        id: 'ACC005',
        modulePath: 'view/acc/005/a',
        htmlSource: 'ACC/005/a/acc-005.html',
        title: 'Mã Diễn giải',
        requiresAuth: true
    },
    {
        id: 'ACC101',
        modulePath: 'view/acc/101/a',
        htmlSource: 'ACC/101/a/acc-101.html',
        title: 'Số dư Tài khoản',
        requiresAuth: true
    },
    {
        id: 'ACC102',
        modulePath: 'view/acc/102/a',
        htmlSource: 'ACC/102/a/acc-102.html',
        title: 'Chi tiết Tài khoản',
        requiresAuth: true
    },

    // ANL - Analytics
    {
        id: 'ANL001',
        modulePath: 'view/anl/001/a',
        htmlSource: 'ANL/001/a/anl-001.html',
        title: 'Phân tích Danh mục',
        requiresAuth: true
    },
    {
        id: 'ANL002',
        modulePath: 'view/anl/002/a',
        htmlSource: 'ANL/002/a/anl-002.html',
        title: 'Cân bằng Danh mục',
        requiresAuth: true
    },

    // APA - Approval
    {
        id: 'APA001',
        modulePath: 'view/apa/001/a',
        htmlSource: 'APA/001/a/apa-001.html',
        title: 'Phê duyệt',
        requiresAuth: true
    },
    {
        id: 'APA002',
        modulePath: 'view/apa/002/a',
        htmlSource: 'APA/002/a/apa-002.html',
        title: 'Chi tiết Phê duyệt',
        requiresAuth: true
    },
    {
        id: 'APA003',
        modulePath: 'view/apa/003/a',
        htmlSource: 'APA/003/a/apa-003.html',
        title: 'Lịch sử Phê duyệt',
        requiresAuth: true
    },
    {
        id: 'APA101',
        modulePath: 'view/apa/101/a',
        htmlSource: 'APA/101/a/apa-101.html',
        title: 'Duyệt lệnh',
        requiresAuth: true
    },
    {
        id: 'APA102',
        modulePath: 'view/apa/102/a',
        htmlSource: 'APA/102/a/apa-102.html',
        title: 'Duyệt Giao dịch',
        requiresAuth: true
    },

    // CAS - Cash Management
    {
        id: 'CAS001',
        modulePath: 'view/cas/001/a',
        htmlSource: 'CAS/001/a/cas-001.html',
        title: 'Nạp tiền',
        requiresAuth: true
    },
    {
        id: 'CAS002',
        modulePath: 'view/cas/002/a',
        htmlSource: 'CAS/002/a/cas-002.html',
        title: 'Rút tiền',
        requiresAuth: true
    },
    {
        id: 'CAS003',
        modulePath: 'view/cas/003/a',
        htmlSource: 'CAS/003/a/cas-003.html',
        title: 'Chuyển tiền',
        requiresAuth: true
    },
    {
        id: 'CAS101',
        modulePath: 'view/cas/101/a',
        htmlSource: 'CAS/101/a/cas-101.html',
        title: 'Đối soát Ngân hàng',
        requiresAuth: true
    },
    {
        id: 'CAS102',
        modulePath: 'view/cas/102/a',
        htmlSource: 'CAS/102/a/cas-102.html',
        title: 'Đối soát Môi giới',
        requiresAuth: true
    },

    // CFN - Cash Flow
    {
        id: 'CFN001',
        modulePath: 'view/cfn/001/a',
        htmlSource: 'CFN/001/a/cfn-001.html',
        title: 'Báo cáo Dòng tiền',
        requiresAuth: true
    },
    {
        id: 'CFN002',
        modulePath: 'view/cfn/002/a',
        htmlSource: 'CFN/002/a/cfn-002.html',
        title: 'Dự báo Dòng tiền',
        requiresAuth: true
    },
    {
        id: 'CFN003',
        modulePath: 'view/cfn/003/a',
        htmlSource: 'CFN/003/a/cfn-003.html',
        title: 'Ngân sách Dòng tiền',
        requiresAuth: true
    },
    {
        id: 'CFN004',
        modulePath: 'view/cfn/004/a',
        htmlSource: 'CFN/004/a/cfn-004.html',
        title: 'Dòng tiền Tự do',
        requiresAuth: true
    },
    {
        id: 'CFN101',
        modulePath: 'view/cfn/101/a',
        htmlSource: 'CFN/101/a/cfn-101.html',
        title: 'Chi tiết Dòng tiền',
        requiresAuth: true
    },
    {
        id: 'CFN102',
        modulePath: 'view/cfn/102/a',
        htmlSource: 'CFN/102/a/cfn-102.html',
        title: 'Xuất Dòng tiền',
        requiresAuth: true
    },

    // DAT - Data Management
    {
        id: 'DAT001',
        modulePath: 'view/dat/001/a',
        htmlSource: 'DAT/001/a/dat-001.html',
        title: 'Nhập dữ liệu Excel',
        requiresAuth: true
    },
    {
        id: 'DAT002',
        modulePath: 'view/dat/002/a',
        htmlSource: 'DAT/002/a/dat-002.html',
        title: 'Xem dữ liệu',
        requiresAuth: true
    },
    {
        id: 'DAT003',
        modulePath: 'view/dat/003/a',
        htmlSource: 'DAT/003/a/dat-003.html',
        title: 'Làm sạch dữ liệu',
        requiresAuth: true
    },
    {
        id: 'DAT004',
        modulePath: 'view/dat/004/a',
        htmlSource: 'DAT/004/a/dat-004.html',
        title: 'Đối soát dữ liệu',
        requiresAuth: true
    },
    {
        id: 'DAT005',
        modulePath: 'view/dat/005/a',
        htmlSource: 'DAT/005/a/dat-005.html',
        title: 'Chất lượng dữ liệu',
        requiresAuth: true
    },
    {
        id: 'DAT006',
        modulePath: 'view/dat/006/a',
        htmlSource: 'DAT/006/a/dat-006.html',
        title: 'Nhật ký dữ liệu',
        requiresAuth: true
    },
    {
        id: 'DAT101',
        modulePath: 'view/dat/101/a',
        htmlSource: 'DAT/101/a/dat-101.html',
        title: 'Nhập BCTC',
        requiresAuth: true
    },
    {
        id: 'DAT102',
        modulePath: 'view/dat/102/a',
        htmlSource: 'DAT/102/a/dat-102.html',
        title: 'Nhập Giá thị trường',
        requiresAuth: true
    },
    {
        id: 'DAT103',
        modulePath: 'view/dat/103/a',
        htmlSource: 'DAT/103/a/dat-103.html',
        title: 'Nhập Sự kiện DN',
        requiresAuth: true
    },

    // FRM - Form Management
    {
        id: 'FRM001',
        modulePath: 'view/frm/001/a',
        htmlSource: 'FRM/001/a/frm-001.html',
        title: 'Danh sách Biểu mẫu',
        requiresAuth: true
    },
    {
        id: 'FRM002',
        modulePath: 'view/frm/002/a',
        htmlSource: 'FRM/002/a/frm-002.html',
        title: 'Tạo Biểu mẫu',
        requiresAuth: true
    },
    {
        id: 'FRM101',
        modulePath: 'view/frm/101/a',
        htmlSource: 'FRM/101/a/frm-101.html',
        title: 'Nhập Biểu mẫu',
        requiresAuth: true
    },
    {
        id: 'FRM102',
        modulePath: 'view/frm/102/a',
        htmlSource: 'FRM/102/a/frm-102.html',
        title: 'Xem Biểu mẫu',
        requiresAuth: true
    },

    // GOV - Governance
    {
        id: 'GOV001',
        modulePath: 'view/gov/001/a',
        htmlSource: 'GOV/001/a/gov-001.html',
        title: 'Quản trị Hệ thống',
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
        title: 'Danh sách Lệnh',
        requiresAuth: true
    },
    {
        id: 'ORD002',
        modulePath: 'view/ord/002/a',
        htmlSource: 'ORD/002/a/ord-002.html',
        title: 'Tạo Lệnh',
        requiresAuth: true
    },
    {
        id: 'ORD002B',
        modulePath: 'view/ord/002/b',
        htmlSource: 'ORD/002/b/ord-002b.html',
        title: 'Chi tiết Lệnh B',
        requiresAuth: true
    },

    // PFL - Portfolio
    {
        id: 'PFL001',
        modulePath: 'view/pfl/001/a',
        htmlSource: 'PFL/001/a/pfl-001.html',
        title: 'Danh sách Danh mục',
        requiresAuth: true
    },
    {
        id: 'PFL002',
        modulePath: 'view/pfl/002/a',
        htmlSource: 'PFL/002/a/pfl-002.html',
        title: 'Chi tiết Danh mục',
        requiresAuth: true
    },
    {
        id: 'PFL002B',
        modulePath: 'view/pfl/002/b',
        htmlSource: 'PFL/002/b/pfl-002b.html',
        title: 'Danh mục B',
        requiresAuth: true
    },
    {
        id: 'PFL002C',
        modulePath: 'view/pfl/002/c',
        htmlSource: 'PFL/002/c/pfl-002c.html',
        title: 'Danh mục C',
        requiresAuth: true
    },
    {
        id: 'PFL002D',
        modulePath: 'view/pfl/002/d',
        htmlSource: 'PFL/002/d/pfl-002d.html',
        title: 'Danh mục D',
        requiresAuth: true
    },

    // SEC - Securities
    {
        id: 'SEC001',
        modulePath: 'view/sec/001/a',
        htmlSource: 'SEC/001/a/sec-001.html',
        title: 'Tìm kiếm Chứng khoán',
        requiresAuth: true
    },
    {
        id: 'SEC002',
        modulePath: 'view/sec/002/a',
        htmlSource: 'SEC/002/a/sec-002.html',
        title: 'Chi tiết Chứng khoán',
        requiresAuth: true
    },
    {
        id: 'SEC002B',
        modulePath: 'view/sec/002/b',
        htmlSource: 'SEC/002/b/sec-002b.html',
        title: 'Chứng khoán B',
        requiresAuth: true
    },
    {
        id: 'SEC003',
        modulePath: 'view/sec/003/a',
        htmlSource: 'SEC/003/a/sec-003.html',
        title: 'Theo dõi Chứng khoán',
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
        title: 'Cài đặt B',
        requiresAuth: true
    },
    {
        id: 'SET001C',
        modulePath: 'view/set/001/c',
        htmlSource: 'SET/001/c/set-001c.html',
        title: 'Cài đặt C',
        requiresAuth: true
    },
    {
        id: 'SET001D',
        modulePath: 'view/set/001/d',
        htmlSource: 'SET/001/d/set-001d.html',
        title: 'Cài đặt D',
        requiresAuth: true
    },

    // SYS - System
    {
        id: 'SYS101',
        modulePath: 'view/sys/101/a',
        htmlSource: 'SYS/101/a/sys-101.html',
        title: 'Người dùng',
        requiresAuth: true
    },
    {
        id: 'SYS102',
        modulePath: 'view/sys/102/a',
        htmlSource: 'SYS/102/a/sys-102.html',
        title: 'Vai trò',
        requiresAuth: true
    },
    {
        id: 'SYS103',
        modulePath: 'view/sys/103/a',
        htmlSource: 'SYS/103/a/sys-103.html',
        title: 'Phân quyền',
        requiresAuth: true
    },
    {
        id: 'SYS104',
        modulePath: 'view/sys/104/a',
        htmlSource: 'SYS/104/a/sys-104.html',
        title: 'Nhật ký Hệ thống',
        requiresAuth: true
    },
    {
        id: 'SYS105',
        modulePath: 'view/sys/105/a',
        htmlSource: 'SYS/105/a/sys-105.html',
        title: 'Cấu hình Hệ thống 105',
        requiresAuth: true
    },
    {
        id: 'SYS106',
        modulePath: 'view/sys/106/a',
        htmlSource: 'SYS/106/a/sys-106.html',
        title: 'Sao lưu',
        requiresAuth: true
    },
    {
        id: 'SYS107',
        modulePath: 'view/sys/107/a',
        htmlSource: 'SYS/107/a/sys-107.html',
        title: 'Khôi phục',
        requiresAuth: true
    },

    // TAX - Tax
    {
        id: 'TAX001',
        modulePath: 'view/tax/001/a',
        htmlSource: 'TAX/001/a/tax-001.html',
        title: 'Thuế',
        requiresAuth: true
    },
    {
        id: 'TAX002',
        modulePath: 'view/tax/002/a',
        htmlSource: 'TAX/002/a/tax-002.html',
        title: 'Chi tiết Thuế',
        requiresAuth: true
    },

    // TSX - Transaction
    {
        id: 'TSX001',
        modulePath: 'view/tsx/001/a',
        htmlSource: 'TSX/001/a/tsx-001.html',
        title: 'Giao dịch',
        requiresAuth: true
    },
    {
        id: 'TSX001B',
        modulePath: 'view/tsx/001/b',
        htmlSource: 'TSX/001/b/tsx-001b.html',
        title: 'Giao dịch B',
        requiresAuth: true
    },
    {
        id: 'TSX001C',
        modulePath: 'view/tsx/001/c',
        htmlSource: 'TSX/001/c/tsx-001c.html',
        title: 'Giao dịch C',
        requiresAuth: true
    },
    {
        id: 'TSX002',
        modulePath: 'view/tsx/002/a',
        htmlSource: 'TSX/002/a/tsx-002.html',
        title: 'Chi tiết Giao dịch',
        requiresAuth: true
    },
    {
        id: 'TSX002B',
        modulePath: 'view/tsx/002/b',
        htmlSource: 'TSX/002/b/tsx-002b.html',
        title: 'Giao dịch B',
        requiresAuth: true
    },
    {
        id: 'TSX003',
        modulePath: 'view/tsx/003/a',
        htmlSource: 'TSX/003/a/tsx-003.html',
        title: 'Nhật ký Giao dịch',
        requiresAuth: true
    },
    {
        id: 'TSX101',
        modulePath: 'view/tsx/101/a',
        htmlSource: 'TSX/101/a/tsx-101.html',
        title: 'Cặp Giao dịch',
        requiresAuth: true
    },
    {
        id: 'TSX102',
        modulePath: 'view/tsx/102/a',
        htmlSource: 'TSX/102/a/tsx-102.html',
        title: 'Đối soát Giao dịch',
        requiresAuth: true
    },

    // UID - User Interface Design
    {
        id: 'UID001',
        modulePath: 'view/uid/001/a',
        htmlSource: 'UID/001/a/uid-001.html',
        title: 'Prototype UI',
        requiresAuth: false
    },
    {
        id: 'UID002',
        modulePath: 'view/uid/002/a',
        htmlSource: 'UID/002/a/uid-002.html',
        title: 'Component Library',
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
