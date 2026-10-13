# Feature Tree — UK Financial App

**Version:** 1.0
**Date:** 2026-10-13
**Total Screens:** 77
**Source:** MATRIX.md + Screen Registry + SPEC.md domain analysis

---

## Cấu trúc tổng quan

```text
Application
├── HOME — Trang chủ & Decision Center
├── PORTFOLIO — Quản lý Danh mục Đầu tư
├── SECURITIES — Chứng khoán
├── ORDERS — Lệnh giao dịch
├── ACCOUNTS — Tài khoản & Dòng tiền
├── ANALYTICS — Phân tích & Rủi ro
├── APPROVAL — Phê duyệt & Đối soát (AR/AP)
├── CASH — Quản lý Tiền mặt & Dự báo
├── CORPFIN — Tài chính Doanh nghiệp (Corporate Finance)
├── DATA — Quản lý Dữ liệu & Import
├── FORMULAS — Thư viện Công thức
├── GOVERNANCE — Quản trị & Chốt kỳ
├── SETTINGS — Cài đặt Người dùng
├── SYSTEM — Cấu hình Hệ thống
├── TAX — Thuế
├── TRANSACTIONS — Phân tích Giao dịch đa kỳ
└── UIDEV — UI Development Tools (Dev only)
```

---

## Chi tiết từng Feature Cluster

### 1. HOME — Trang chủ & Decision Center
**Màn hình chính:** HOM001A — Trung tâm Ra quyết định Tài chính
- **Vai trò:** Dashboard chính, tổng quan KPI, cảnh báo, quick actions
- **Màn hình con:** Không có (entry point)

### 2. PORTFOLIO — Quản lý Danh mục Đầu tư
**Màn hình chính:** PFL001A — Danh sách Danh mục Đầu tư
- **Vai trò:** Danh sách, tìm kiếm, filter, tạo mới
- **Màn hình con:**
  - PFL002A — Chi tiết Danh mục Đầu tư (drill-down từ PFL001A)
    - PFL002B — Tạo/Sửa Danh mục (Modal, từ PFL001A/PFL002A)
    - PFL002C — Positions Tab (con của PFL002A)
    - PFL002D — Transactions Tab (con của PFL002A)
  - PFL003A — (Reserved)
  - PFL004A — (Reserved)

### 3. SECURITIES — Chứng khoán
**Màn hình chính:** SEC001A — Tìm kiếm Chứng khoán
- **Vai trò:** Master list, search, filter, watchlist toggle
- **Màn hình con:**
  - SEC002A — Chi tiết Chứng khoán (drill-down từ SEC001A)
    - SEC002B — Biểu đồ Giá (Tab con của SEC002A)
  - SEC003A — Watchlist (danh sách theo dõi, truy cập độc lập từ SEC001A)

### 4. ORDERS — Lệnh giao dịch
**Màn hình chính:** ORD001A — Danh sách Lệnh
- **Vai trò:** List, filter, status, actions
- **Màn hình con:**
  - ORD002A — Chi tiết Lệnh (drill-down từ ORD001A)
  - ORD002B — Tạo Lệnh Mới (Modal, từ ORD001A)
  - ORD101A — (Reserved: Order History/Archive)
  - ORD102A — (Reserved: Order Templates)
  - ORD103A — (Reserved: Order Approval)

### 5. ACCOUNTS — Tài khoản & Dòng tiền
**Màn hình chính:** ACC001A — Dòng tiền & Thanh khoản
- **Vai trò:** Dashboard dòng tiền, KPI, chart, movements table
- **Màn hình con:**
  - ACC002A — Chi tiết Tài khoản (drill-down từ ACC001A)
    - ACC002B — Nạp tiền (Modal, từ ACC002A)
    - ACC002C — Rút tiền (Modal, từ ACC002A)
  - ACC003A — Xuất báo cáo Dòng tiền (từ ACC001A)
  - ACC004A — (Reserved: Account List)
  - ACC005A — Danh mục Mã mô tả Dòng tiền (catalog, truy cập độc lập)
  - ACC101A — Cài đặt Tài khoản (settings)
  - ACC102A — Chi tiết Giao dịch (drill-down từ ACC002A hoặc ACC001A table)

### 6. ANALYTICS — Phân tích & Rủi ro
**Màn hình chính:** ANL001A — Phân tích Danh mục (Portfolio Analytics Dashboard)
- **Vai trò:** 4-tab dashboard (Performance, Allocation, Risk, Rebalance)
- **Màn hình con:**
  - ANL002A — Cân bằng lại Danh mục (Rebalance Portfolio, workflow từ ANL001A tab Rebalance)

### 7. APPROVAL — Phê duyệt & Đối soát (AR/AP)
**Màn hình chính:** APA001A — Phân tích Phải thu & Tuổi nợ (AR Aging)
- **Vai trò:** AR dashboard, aging buckets, DSO, collection
- **Màn hình con:**
  - APA003A — Ghi nhận & Đối soát Thu (AR Receipt & Reconciliation, workflow từ APA001A)

**Màn hình chính:** APA002A — Phân tích Phải trả & Lịch đến hạn (AP Aging)
- **Vai trò:** AP dashboard, DPO, payment schedule, early payment
- **Màn hình con:** Không có màn hình con trực tiếp

**Cấu hình (Settings):**
  - APA101A — Hạn mức Tín dụng & Kỳ hạn (Credit Limit & Terms)
  - APA102A — Cấu hình APAR (APAR Configuration)

### 8. CASH — Quản lý Tiền mặt & Dự báo
**Màn hình chính:** CAS001A — Bảng điều khiển Dòng tiền (Cash Flow Dashboard)
- **Vai trò:** KPI strip, bank accounts, transactions, quick actions
- **Màn hình con:**
  - CAS002A — Dự báo Dòng tiền (Forecast, workflow từ CAS001A)
  - CAS003A — Báo cáo Lưu chuyển Tiền tệ B03 (statutory report)
  - CAS101A — Cấu hình Nguồn dữ liệu Dòng tiền (Data Source Config)
  - CAS102A — Kịch bản Dự báo Dòng tiền (Forecast Scenarios, con của CAS002A)

### 9. CORPFIN — Tài chính Doanh nghiệp
**Màn hình chính (Analysis Tools):**
  - CFN001A — Phân tích Dupont (ROE)
  - CFN002A — Đánh giá Sức khỏe Tài chính (Z-Score)
  - CFN003A — Thẩm định Dự án Đầu tư (NPV/IRR)
  - CFN004A — Buồng Chỉ huy Chiến lược (Strategic Dashboard)

**Cấu hình (Settings):**
  - CFN101A — Tham số WACC & CAPM (parameters cho CFN001-004)
  - CFN102A — Cam kết Tín dụng (Covenant, monitoring cho CFN002)

### 10. DATA — Quản lý Dữ liệu & Import
**Màn hình chính:** DAT001A — Trung tâm & Ma trận Sẵn sàng Dữ liệu
- **Vai trò:** Overview, readiness matrix, import status
- **Màn hình con:**
  - DAT002A — Bộ BCTC (B01/B02/B03) (import financial statements)
  - DAT003A — Tiền mặt & Sao kê Ngân hàng (bank statements import)
  - DAT004A — Công nợ mở (AR/AP open items import)
  - DAT005A — Giả định Vận hành (forecast assumptions import)
  - DAT006A — Nạp lịch sử Đa kỳ (bulk historical import)

**Cấu hình (Settings):**
  - DAT101A — Kết nối Nguồn & Lịch nạp (Source Connections & Schedule)
  - DAT102A — Mapping Chỉ tiêu & Quy tắc Validate (Metric Mapping & Validation)
  - DAT103A — Ngưỡng Stale & Cảnh báo Thiếu Field (Stale Thresholds & Alerts)

### 11. FORMULAS — Thư viện Công thức
**Màn hình chính:** FRM001A — Thư viện Công thức (Formula Library)
- **Vai trò:** Catalog, search, version, dependency graph
- **Màn hình con:**
  - FRM002A — Soạn thảo Công thức (Formula Editor, create/edit từ FRM001A)
  - FRM101A — Quản lý Biến số Hệ thống (System Variables, catalog phụ thuộc)
  - FRM102A — Môi trường Kiểm thử Công thức (Test Environment, từ FRM002A)

### 12. GOVERNANCE — Quản trị & Chốt kỳ
**Màn hình chính:** GOV001A — Chốt kỳ Báo cáo (Period Close Certification)
- **Vai trò:** Certification workflow, readiness checklist, WACC lock
- **Màn hình con:** Không có

### 13. SETTINGS — Cài đặt Người dùng
**Màn hình chính:** SET001A — Cài đặt chung (General Settings - tabbed)
- **Tabs:**
  - SET001A (General) — Profile basics
  - SET001B — Profile Tab (Profile details)
  - SET001C — Notifications Tab
  - SET001D — Security Tab
- **Màn hình con:** SET002A — (Reserved: Appearance/Theme)

### 14. SYSTEM — Cấu hình Hệ thống
**Màn hình chính:** SYS101A — Doanh nghiệp & Chế độ BCTC
- **Vai trò:** Company master data, accounting regime
- **Màn hình con (Peer settings):**
  - SYS102A — Thuế suất Mô hình (TNDN / VAT tham chiếu)
  - SYS103A — Tài khoản Ngân hàng (Nguồn thanh khoản)
  - SYS104A — Phân quyền Màn hình (Permission Matrix)
  - SYS105A — Kỳ Phân tích & Báo cáo (Period Spine)
  - SYS106A — Cài đặt Locale (Locale Settings Data)
  - SYS107A — Ngôn ngữ & Định dạng (Language & Formats)

### 15. TAX — Thuế
**Màn hình chính:** TAX001A — Quản lý Thuế
- **Vai trò:** Tax lots, wash sales, harvesting, TNCN 0.1%
- **Màn hình con:**
  - TAX002A — Báo cáo Thuế (Tax Reports, từ TAX001A)

### 16. TRANSACTIONS — Phân tích Giao dịch đa kỳ
**Màn hình chính:** TSX001A — Workspace Đa kỳ (Table × Chart)
- **Vai trị:** Multi-period workspace, grain/period/metric selectors, brush interaction
- **Tabs (child screens):**
  - TSX001A — Main Workspace
  - TSX001B — Multi-Currency Tab
  - TSX001C — Export Tab
- **Màn hình con phân tích nâng cao:**
  - TSX002A — Ma trận Chỉ tiêu × Kỳ (Heatmap)
    - TSX002B — Heatmap Variance Tab
  - TSX003A — So sánh Kỳ & YoY / TTM / CAGR
- **Cấu hình:**
  - TSX101A — Bộ Metric Yêu thích & Dải kỳ Mặc định
  - TSX102A — Period Spine & Horizon Hệ thống

### 17. UIDEV — UI Development Tools (Dev only)
**Màn hình chính:** UID001A — KPI Explain Panel
- **Vai trò:** Lineage, input components, calculation trace
- **Màn hình con:**
  - UID002A — Period Selector (Component, reusable component demo)

---

## Quan hệ Cha-Con (Parent-Child) Summary

| Parent Screen | Child Screens | Relationship Type |
|---------------|---------------|-------------------|
| HOM001A | — | Root entry |
| PFL001A | PFL002A, PFL002B, PFL002C, PFL002D | List → Detail → Tabs |
| SEC001A | SEC002A, SEC002B, SEC003A | List → Detail + Chart Tab + Watchlist |
| ORD001A | ORD002A, ORD002B | List → Detail + Create Modal |
| ACC001A | ACC002A, ACC002B, ACC002C, ACC003A, ACC004A, ACC005A, ACC101A, ACC102A | Dashboard → Detail, Modals, Reports, Catalog, Settings |
| ANL001A | ANL002A | Dashboard → Workflow |
| APA001A | APA003A | Dashboard → Workflow |
| APA002A | — | Dashboard |
| APA101A, APA102A | — | Settings (peer) |
| CAS001A | CAS002A, CAS003A, CAS101A, CAS102A | Dashboard → Forecast, Report, Config, Scenarios |
| CFN001A-004A | CFN101A, CFN102A | Analysis Tools → Parameters |
| DAT001A | DAT002A-006A, DAT101A-103A | Center → Import Screens, Config |
| FRM001A | FRM002A, FRM101A, FRM102A | Library → Editor, Variables, Test |
| GOV001A | — | Standalone workflow |
| SET001A | SET001B, SET001C, SET001D | Tabbed Settings |
| SYS101A | SYS102A-107A | Peer System Settings |
| TAX001A | TAX002A | Dashboard → Report |
| TSX001A | TSX001B, TSX001C, TSX002A, TSX002B, TSX003A, TSX101A, TSX102A | Workspace → Tabs, Advanced Analysis, Config |
| UID001A | UID002A | Tool → Component Demo |

---

## Navigation Mapping (Sidebar)

Chỉ hiển thị **Màn hình chính (Entry Points)** trên sidebar. Màn hình con truy cập từ trong màn hình chính.

| Sidebar Section | Screen ID | Screen Name (VI) | Route |
|-----------------|-----------|------------------|-------|
| **Home** | HOM001A | Trung tâm Ra quyết định | /view/hom/001/a |
| **Portfolio** | PFL001A | Danh sách Danh mục | /view/pfl/001/a |
| **Securities** | SEC001A | Tìm kiếm Chứng khoán | /view/sec/001/a |
| | SEC003A | Watchlist | /view/sec/003/a |
| **Orders** | ORD001A | Danh sách Lệnh | /view/ord/001/a |
| **Accounts** | ACC001A | Dòng tiền & Thanh khoản | /view/acc/001/a |
| | ACC005A | Danh mục Mã Dòng tiền | /view/acc/005/a |
| | ACC101A | Cài đặt Tài khoản | /view/acc/101/a |
| **Analytics** | ANL001A | Phân tích Danh mục | /view/anl/001/a |
| **Approval** | APA001A | Phân tích Phải thu | /view/apa/001/a |
| | APA002A | Phân tích Phải trả | /view/apa/002/a |
| | APA101A | Hạn mức Tín dụng | /view/apa/101/a |
| **Cash** | CAS001A | Bảng điều khiển Dòng tiền | /view/cas/001/a |
| | CAS101A | Cấu hình Nguồn DL | /view/cas/101/a |
| **CorpFin** | CFN001A | Phân tích Dupont | /view/cfn/001/a |
| | CFN002A | Z-Score | /view/cfn/002/a |
| | CFN003A | Thẩm định Dự án | /view/cfn/003/a |
| | CFN004A | Command Center | /view/cfn/004/a |
| | CFN101A | WACC & CAPM | /view/cfn/101/a |
| **Data** | DAT001A | Trung tâm Sẵn sàng DL | /view/dat/001/a |
| | DAT101A | Kết nối Nguồn | /view/dat/101/a |
| **Formulas** | FRM001A | Thư viện Công thức | /view/frm/001/a |
| **Governance** | GOV001A | Chốt kỳ Báo cáo | /view/gov/001/a |
| **Settings** | SET001A | Cài đặt chung | /view/set/001/a |
| **System** | SYS101A | Doanh nghiệp & BCTC | /view/sys/101/a |
| | SYS103A | Tài khoản Ngân hàng | /view/sys/103/a |
| | SYS104A | Phân quyền | /view/sys/104/a |
| | SYS105A | Kỳ Phân tích | /view/sys/105/a |
| | SYS106A | Locale Settings | /view/sys/106/a |
| **Tax** | TAX001A | Quản lý Thuế | /view/tax/001/a |
| **Transactions** | TSX001A | Workspace Đa kỳ | /view/tsx/001/a |
| | TSX101A | Metric Yêu thích | /view/tsx/101/a |
| | TSX102A | Period Spine | /view/tsx/102/a |
| **UI Dev** | UID001A | KPI Explain Panel | /view/uid/001/a |

---

## Route Metadata Enhancement

Mỗi route cần metadata sau:

```typescript
interface RouteMeta {
    requiresAuth: boolean
    screenId: string
    feature: string           // e.g., 'portfolio', 'securities'
    parentScreen?: string     // parent screenId for breadcrumbs
    isMainEntry: boolean      // true for sidebar entry points
    titleKey: string          // i18n key for screen title
}
```

---

## Implementation Notes

1. **Sidebar chỉ hiển thị `isMainEntry: true` screens**
2. **Breadcrumb** tự động build từ `parentScreen` chain
3. **Document title** lấy từ `titleKey` + locale
4. **Nested routes** chỉ dùng cho true parent-child (tabbed screens như PFL002A/B/C/D, TSX001A/B/C)
5. **Modal screens** (PFL002B, ACC002B/C, ORD002B) không có route riêng — dùng Vue `<Teleport>` hoặc component modal