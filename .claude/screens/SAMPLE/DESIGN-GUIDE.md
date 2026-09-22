# 🎯 MÀN HÌNH TÀI CHÍNH - DESIGN PATTERNS GUIDE

> **Mục đích:** Catalog đầy đủ các UI patterns cho ứng dụng tài chính/ngân hàng
> **Stack:** Vue 3 + UK Vue Components
> **Cập nhật:** 2026-09

---

## MỤC LỤC

1. [Patterns Cơ bản (Generic)](#1-patterns-cơ-bản-generic)
2. [Patterns Ngân hàng (Banking)](#2-patterns-ngân-hàng-banking)
3. [Patterns Tài chính (Financial)](#3-patterns-tài-chính-financial)
4. [Patterns Phê duyệt (Workflow)](#4-patterns-phê-duyệt-workflow)
5. [Patterns Phân tích (Analysis)](#5-patterns-phân-tích-analysis)
6. [Patterns Khách hàng (Customer)](#6-patterns-khách-hàng-customer)
7. [Component Mapping](#7-component-mapping)
8. [Design Rules](#8-design-rules)

---

## 1. PATTERNS CƠ BẢN (GENERIC)

### 1.1 SET - Settings / CRUD
```
┌─────────────────────────────────────────────────────────────┐
│ [Function Area] [+ Tạo mới] [Đăng ký] [Xóa]               │
├─────────────────────────────────────────────────────────────┤
│ ┌───────────────┐ ┌─────────────────────────────────────┐│
│ │   GRID       │ │ DETAIL FORM                          ││
│ │   Table      │ │ ┌─────────────────────────────────┐  ││
│ │   ─────────  │ │ │ Mã: [___][___]                   │  ││
│ │   Row 1 ●   │ │ │ Tên: [___________________]       │  ││
│ │   Row 2     │ │ │ Loại: [dropdown] [+Thêm mới]    │  ││
│ │   Row 3     │ │ │ Mô tả: [textarea]               │  ││
│ │              │ │ └─────────────────────────────────┘  ││
│ │              │ │ [Quay lại]           [Lưu]         ││
│ └───────────────┘ └─────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Quản lý danh sách + chi tiết (Account, Loại TK, Khách hàng) |
| **Layout** | `AppMasterDetailLayout` |
| **Components** | `NtsTGrid` + `AppFormLayout` |
| **Ví dụ** | `fn-acc-001` (Tài khoản), `fn-cus-001` (Khách hàng) |

---

### 1.2 INQUIRY - Tra cứu / Tìm kiếm
```
┌─────────────────────────────────────────────────────────────┐
│ [Function Area] [Export] [Làm mới]                         │
├─────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────┐│
│ │ ▼ Điều kiện tìm kiếm     [Nhập lại] [Tìm kiếm]      ││
│ ├─────────────────────────────────────────────────────────┤│
│ │ Từ ngày: [____]  Đến ngày: [____]  Loại: [dropdown]  ││
│ └─────────────────────────────────────────────────────────┘│
│ ┌─────────────────────────────────────────────────────────┐│
│ │ STT │ Mã    │ Tên      │ Ngày      │ Trạng thái     ││
│ │─────│───────│───────────│───────────│─────────────────││
│ │  1  │ 001   │ Mục 1    │ 01/09/24  │ Hoàn tất       ││
│ │  2  │ 002   │ Mục 2    │ 02/09/24  │ Đang xử lý     ││
│ ├─────────────────────────────────────────────────────────┤│
│ │ Tổng: 100 bản ghi | Trang 1/10    « ‹ 1 2 3 › »    ││
│ └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Tra cứu với filter + kết quả (Transaction, Ledger, Report) |
| **Layout** | `AppInquiryLayout` |
| **Components** | `NtsDateRangePicker`, `NtsComboBox`, `NtsTGrid`, Pagination |
| **Ví dụ** | `fn-tx-001` (Giao dịch), `fn-gl-001` (Sổ cái) |

---

### 1.3 TAB - Đa khía cạnh
```
┌─────────────────────────────────────────────────────────────┐
│ [Function Area] [+ Tạo mới] [Đăng ký] [Xóa]               │
├─────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────┐│
│ │ Chi tiết: VCB-001 - Vietcombank                        ││
│ ├─────────────────────────────────────────────────────────┤│
│ │ [Thông tin] [Giao dịch] [Lịch sử] [Cài đặt]          ││
│ ├─────────────────────────────────────────────────────────┤│
│ │                                                         ││
│ │ Form fields hoặc Grid tùy tab                           ││
│ │                                                         ││
│ └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Một đối tượng có nhiều khía cạnh (Account + Transactions + History) |
| **Layout** | `AppTabbedDetailLayout` |
| **Components** | `NtsTabPanel`, `NtsTGrid`, Forms |
| **Ví dụ** | Customer detail, Account detail |

---

### 1.4 WIZARD - Quy trình nhiều bước
```
┌─────────────────────────────────────────────────────────────┐
│         [● Bước 1]──[● Bước 2]──[○ Bước 3]──[○ Hoàn tất]│
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  Bước 2: Cấu hình                                        │
│  Nhập thông tin cấu hình.                                 │
│                                                             │
│  Tên: [___________________]                               │
│  Loại: [dropdown]                                        │
│  ☑ Bật thông báo                                         │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                            [Hủy]  [← Quay lại] [Tiếp tục →]│
└─────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Tạo mới phức tạp, Setup, Configuration |
| **Layout** | `ScreenLayout` + custom step indicator |
| **Components** | `AppFormLayout`, `NtsButton`, step indicator |
| **Ví dụ** | Account opening, Import wizard, Setup wizard |

---

### 1.5 DASHBOARD - Tổng quan KPIs
```
┌─────────────────────────────────────────────────────────────┐
│ [Function Area] [Làm mới] [Export]                        │
├─────────────────────────────────────────────────────────────┤
│ ┌────────────┐ ┌────────────┐ ┌────────────┐ ┌──────────┐
│ │ Tổng tài sản│ │Doanh thu  │ │ Chi phí    │ │Lợi nhuận │
│ │   1.2T     │ │   850B    │ │   420B     │ │  430B    │
│ │ ↑ +12%     │ │ ↑ +8%     │ │ ↓ -3%      │ │ ↑ +15%   │
│ └────────────┘ └────────────┘ └────────────┘ └──────────┘
│ ┌───────────────────────┐ ┌───────────────────────────────┐│
│ │ Doanh thu theo tháng │ │ Tỷ lệ chi phí                 ││
│ │     [Biểu đồ cột]    │ │     [Biểu đồ tròn]           ││
│ └───────────────────────┘ └───────────────────────────────┘│
│ ┌─────────────────────────────────────────────────────────┐│
│ │ Giao dịch gần đây                          [Xem tất cả]││
│ │ STT │ Ngày │ Mô tả        │ Số tiền      │ Trạng thái ││
│ │─────│──────│───────────────│───────────────│─────────────││
│ │  1  │01/09 │Thanh toán HĐ │-50,000,000 đ │ Hoàn tất  ││
│ └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Dashboard tổng quan, KPIs, Charts |
| **Layout** | `AppDashboardLayout` |
| **Components** | `AppMetricCard`, `NtsTGrid`, Charts |
| **Ví dụ** | CFO Dashboard, Home screen |

---

### 1.6 PAIR - Bảng + Biểu đồ
```
┌─────────────────────────────────────────────────────────────┐
│ [Function Area] [Export] [Làm mới]                        │
├────────────────────────────┬──────────────────────────────┤
│ TABLE                      │ CHART                         │
│ ┌────────────────────────┐ │ [Cột] [Đường] [Tròn] [Miền]│
│ │ Tháng │ DT │ CP │ LN  │ │ ┌────────────────────────┐  ││
│ │───────│─────│─────│─────│ │ │   [Biểu đồ]         │  ││
│ │ T1    │ 100 │ 60  │ 40  │ │ │                      │  ││
│ │ T2    │ 120 │ 70  │ 50  │ │ │                      │  ││
│ │ T3    │ 110 │ 65  │ 45  │ │ │                      │  ││
│ └────────────────────────┘ │ └────────────────────────┘  ││
│                            │ [Tất cả] [12T] [6T] [3T]   │
└────────────────────────────┴──────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Phân tích dữ liệu, Table đồng thời với Chart |
| **Layout** | `AppPairLayout` |
| **Components** | `NtsTGrid`, Chart, Chart type tabs |
| **Ví dụ** | Cash flow analysis, Revenue analysis |

---

## 2. PATTERNS NGÂN HÀNG (BANKING)

### 2.1 ACCOUNT INQUIRY - Tra cứu tài khoản
```
┌─────────────────────────────────────────────────────────────┐
│ [Function Area] [Tạo mới] [Export]                        │
├─────────────────────────────────────────────────────────────┤
│ ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐            │
│ │Tổng số │ │ Hoạt   │ │ Khóa   │ │ Số dư  │            │
│ │  150    │ │ động   │ │  5     │ │  2.5T  │            │
│ └─────────┘ └─────────┘ └─────────┘ └─────────┘            │
│ ┌─────────────────────────────────────────────────────────┐│
│ │ STT │ Mã TK │ Ngân hàng │ Số dư │ Trạng thái │        ││
│ │─────│───────│───────────│────────│─────────────│        ││
│ │  1  │VCB-001│ Vietcom  │100B   │ Hoạt động  │        ││
│ │  2  │VTB-001│ Vietin   │ 80B   │ Hoạt động  │        ││
│ └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Xem danh sách tài khoản, số dư |
| **Layout** | `AppPageLayout` + KPI strip |
| **Components** | `AppMetricStripLayout`, `AppMetricCard`, `NtsTGrid` |
| **UK Pattern** | SET pattern với Metric Cards |

---

### 2.2 TRANSACTION LISTING - Danh sách giao dịch
```
┌─────────────────────────────────────────────────────────────┐
│ ▼ Điều kiện tìm kiếm                                    │
├─────────────────────────────────────────────────────────────┤
│ Tài khoản: [dropdown]  Từ ngày: [date]  Đến: [date]    │
│ Loại GD: [dropdown]     Số tiền: [min] - [max]          │
│ [Nhập lại]                          [Tìm kiếm]           │
├─────────────────────────────────────────────────────────────┤
│ STT │ Ngày      │ Mô tả          │ Số tiền     │ TT     │
│─────│───────────│─────────────────│─────────────│────────│
│  1  │01/09/24  │Thanh toán HĐ   │-50,000,000  │ ✓      │
│  2  │01/09/24  │Thu tiền KH     │+100,000,000 │ ✓      │
│  3  │02/09/24  │TT NCC          │-75,000,000  │ ⏳     │
└─────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Xem lịch sử giao dịch |
| **Layout** | `AppInquiryLayout` |
| **Components** | `NtsDateRangePicker`, `NtsComboBox`, `NtsNumberEditor`, `NtsTGrid` |

---

### 2.3 TRANSFER - Chuyển khoản
```
┌─────────────────────────────────────────────────────────────┐
│ Nội dung: Chuyển tiền                                    │
├─────────────────────────────────────────────────────────────┤
│ Tài khoản nguồn:    [dropdown         ▼]                │
│ Số dư khả dụng:                     100,000,000 đ        │
│                                                             │
│ Tài khoản đích:    [dropdown         ▼]                  │
│                          hoặc [Nhập số TK mới]            │
│                                                             │
│ Số tiền:            [________________] đ                 │
│ Phí giao dịch:                     0 đ                    │
│ Tổng thanh toán:                  50,000,000 đ           │
│                                                             │
│ Nội dung:           [________________________]             │
│                                                             │
│ Ngày giao dịch:    [date picker      ▼]                 │
├─────────────────────────────────────────────────────────────┤
│                        [Hủy]            [Chuyển tiền]       │
└─────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Chuyển khoản nội bộ, cross-bank |
| **Layout** | `AppFormLayout` (centered, max-width) |
| **Components** | `NtsComboBox`, `NtsNumberEditor`, `NtsDatePicker` |
| **Validation** | `useErrors()`, số dư ≥ số tiền |

---

### 2.4 PAYMENT ENTRY - Thanh toán
```
┌─────────────────────────────────────────────────────────────┐
│ Tạo thanh toán                                            │
├─────────────────────────────────────────────────────────────┤
│ Người thụ hưởng:  [dropdown/search        ]              │
│                      Công ty ABC - TK 1234567890            │
│                                                             │
│ Số tiền:          [____________________] đ              │
│ Phương thức:      ○ Chuyển khoản  ● Thanh toán ngay     │
│                                                             │
│ Hóa đơn đính kèm: [+ Thêm file]                          │
│  📄 invoice_001.pdf                                        │
│                                                             │
│ Ghi chú:         [________________________]              │
├─────────────────────────────────────────────────────────────┤
│                        [Hủy]            [Tạo thanh toán]   │
└─────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Tạo lệnh thanh toán |
| **Components** | `NtsComboBox` (search), `NtsNumberEditor`, `NtsFileUpload` |

---

## 3. PATTERNS TÀI CHÍNH (FINANCIAL)

### 3.1 JOURNAL ENTRY - Bút toán
```
┌─────────────────────────────────────────────────────────────┐
│ Bút toán hàng ngày                                         │
├─────────────────────────────────────────────────────────────┤
│ Ngày: [date]     Kỳ: [dropdown]     Số hiệu: [AUTO]      │
├─────────────────────────────────────────────────────────────┤
│ Diễn giải: [________________________________]             │
├─────────────────────────────────────────────────────────────┤
│ STT │ Tài khoản    │ Diễn giải    │ Nợ         │ Có     │
│─────│───────────────│──────────────│─────────────│────────│
│  1  │ [dropdown ▼] │              │ 50,000,000  │        │
│  2  │ [dropdown ▼] │              │             │50,000,0│
│─────────────────────────────────────────────────────────────│
│                              Tổng cộng:│ 50,000,000  │50,000,0│
│                                         │     0       │   0   │
├─────────────────────────────────────────────────────────────┤
│                        [Hủy]  [Kiểm tra]  [Ghi sổ]        │
└─────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Hạch toán double-entry |
| **Layout** | `AppFormLayout` + Editable Grid |
| **Components** | `NtsTGrid` (editable), `NtsComboBox`, `NtsNumberEditor` |
| **Validation** | Tổng Nợ = Tổng Có |

---

### 3.2 TRIAL BALANCE - Bảng cân đối thử
```
┌─────────────────────────────────────────────────────────────┐
│ Bảng cân đối thử - Kỳ 09/2024                             │
├─────────────────────────────────────────────────────────────┤
│ Tài khoản │ Tên tài khoản        │ Nợ          │ Có        │
│───────────┼───────────────────────┼─────────────┼───────────│
│ 1111      │ Tiền mặt             │ 50,000,000  │           │
│ 1121      │ Tiền gửi ngân hàng   │ 100,000,000 │           │
│ 1561      │ Hàng hóa             │ 80,000,000  │           │
│───────────┴───────────────────────┴─────────────┼───────────│
│ TỔNG CỘNG                          │150,000,000  │  0       │
├─────────────────────────────────────────────────────────────┤
│ [Export PDF]  [In]                                        │
└─────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Báo cáo kỳ, audit |
| **Layout** | `AppReportLayout` |
| **Components** | `NtsTGrid` với footer totals |

---

### 3.3 BUDGET ENTRY - Nhập ngân sách
```
┌─────────────────────────────────────────────────────────────┐
│ Nhập ngân sách 2024 - Phòng Kinh doanh                    │
├─────────────────────────────────────────────────────────────┤
│ Phòng: [Kinh doanh ▼]    Năm: [2024 ▼]    [Tải mẫu]      │
├─────────────────────────────────────────────────────────────┤
│ STT │ Khoản mục        │ Q1       │ Q2       │ Q3   │ Q4 │
│─────│──────────────────│───────────│───────────│──────│────│
│  1  │ Lương nhân viên │[________]│[________]│[____]│[__]│
│  2  │ Văn phòng phẩm  │[________]│[________]│[____]│[__]│
│  3  │ Marketing       │[________]│[________]│[____]│[__]│
│─────────────────────────────────────────────────────────────│
│ TỔNG                   │[________]│[________]│[____]│[__]│
├─────────────────────────────────────────────────────────────┤
│                        [Hủy]  [Tạm lưu]  [Phê duyệt]     │
└─────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Nhập liệu ngân sách |
| **Layout** | `AppPageLayout` + Editable Grid |
| **Components** | `NtsTGrid` (editable) với inline editing |

---

### 3.4 BUDGET vs ACTUAL - So sánh ngân sách
```
┌─────────────────────────────────────────────────────────────┐
│ So sánh Ngân sách vs Thực hiện - Q3/2024                  │
├─────────────────────────────────────────────────────────────┤
│ STT │ Khoản mục     │ Budget  │ Actual │ Chênh lệch │ %  │
│─────│───────────────│──────────│────────│────────────│────│
│  1  │ Lương        │ 150,000  │ 148,000│   -2,000   │ 99%│
│  2  │ Marketing     │  50,000  │  55,000│   +5,000   │110%│
│─────┴───────────────│──────────│────────│────────────│────│
│ TỔNG              │ 200,000  │ 203,000│   +3,000   │102%│
├─────────────────────────────────────────────────────────────┤
│ 🟢 < 100% (Tiết kiệm)  🟡 100% (Đạt)  🔴 > 100% (Vượt) │
└─────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Giám sát ngân sách |
| **Layout** | `AppCompareLayout` hoặc Grid với comparison columns |
| **Components** | `NtsTGrid` + color coding |

---

### 3.5 TAX CALCULATION - Tính thuế
```
┌─────────────────────────────────────────────────────────────┐
│ Tính thuế GTGT - Kỳ 09/2024                               │
├─────────────────────────────────────────────────────────────┤
│ Thuế GTGT đầu ra:                                         │
│   Tổng doanh thu chịu thuế:     [display: 850,000,000]    │
│   Thuế GTGT (10%):               [display:  85,000,000]    │
│                                                             │
│ Thuế GTGT đầu vào:                                         │
│   Tổng VAT đầu vào:              [display: 42,000,000]    │
│                                                             │
│ ─────────────────────────────────────────────────────────   │
│ Thuế phải nộp:                    [display: 43,000,000]  │
│                                                             │
│ [Xem chi tiết]                                             │
├─────────────────────────────────────────────────────────────┤
│                        [Hủy]  [Tạm tính]  [Nộp thuế]      │
└─────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Tính VAT, CIT, WHT |
| **Layout** | `AppFormLayout` (read-only computed) |
| **Components** | `NtsNumberEditor` (disabled), `NtsMultilineEditor` |

---

## 4. PATTERNS PHÊ DUYỆT (WORKFLOW)

### 4.1 APPROVAL QUEUE - Hàng đợi phê duyệt
```
┌─────────────────────────────────────────────────────────────┐
│ Dashboard / Phê duyệt chờ                                   │
├─────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────┐│
│ │ ✓ Chọn tất cả  | Bỏ chọn    [Phê duyệt] [Từ chối]    ││
│ └─────────────────────────────────────────────────────────┘│
│ ┌─────────────────────────────────────────────────────────┐│
│ │ ☐ STT │ Ngày    │ Nội dung        │ Số tiền    │ Người ││
│ │ ☑  1  │01/09/24│Thanh toán NCC   │ 50,000,000 │ Ng.A  ││
│ │ ☑  2  │01/09/24│Mua vật tư      │ 30,000,000 │ Ng.B  ││
│ │ ☐  3  │02/09/24│Thanh toán điện  │ 15,000,000 │ Ng.C  ││
│ └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Phê duyệt thanh toán, tài liệu |
| **Layout** | `AppToolbarLayout` (breadcrumb + actions + grid) |
| **Components** | `NtsTGrid` với checkbox, `NtsButton` (Approve/Reject) |

---

### 4.2 APPROVAL DETAIL - Chi tiết phê duyệt
```
┌─────────────────────────────────────────────────────────────┐
│ Chi tiết yêu cầu #001                                      │
├──────────────────────┬──────────────────────────────────────┤
│ Trạng thái: ⏳ Chờ phê duyệt                               │
├──────────────────────┴──────────────────────────────────────┤
│ Người yêu cầu: Nguyễn Văn A                               │
│ Ngày tạo: 01/09/2024 14:30                                │
│ Loại: Thanh toán nhà cung cấp                             │
├─────────────────────────────────────────────────────────────┤
│ Tài khoản:        [VCB-001 Vietcombank]                   │
│ Số tiền:          50,000,000 đ                            │
│ Người thụ hưởng:  Công ty XYZ - TK 9876543210            │
│ Nội dung:         Thanh toán hóa đơn tháng 8              │
├─────────────────────────────────────────────────────────────┤
│ File đính kèm: 📄 HĐ_001.pdf  📄 HĐ_002.pdf             │
├─────────────────────────────────────────────────────────────┤
│ [Hủy]  [Từ chối]                      [Phê duyệt]         │
└─────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Xem chi tiết trước khi approve/reject |
| **Layout** | `AppApprovalLayout` |
| **Components** | Status badge, metadata panel, action buttons |

---

### 4.3 MULTI-LEVEL APPROVAL - Phê duyệt nhiều cấp
```
┌─────────────────────────────────────────────────────────────┐
│ [Thông tin] [Phê duyệt] [Lịch sử] [Cài đặt]              │
├─────────────────────────────────────────────────────────────┤
│ Lịch sử phê duyệt:                                        │
│ ┌─────────────────────────────────────────────────────────┐│
│ │ ✓ Cấp 1: Nguyễn Văn A - 01/09/2024 14:30             ││
│ │   "Đã kiểm tra, OK"                                    ││
│ │ ✓ Cấp 2: Trần Thị B - 01/09/2024 15:00               ││
│ │   "Approved"                                           ││
│ │ ⏳ Cấp 3: Lê Văn C - Đang chờ...                       ││
│ └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Approval nhiều cấp |
| **Layout** | `AppTabbedDetailLayout` với History tab |
| **Components** | `NtsTabPanel`, timeline view |

---

### 4.4 DELEGATION - Ủy quyền
```
┌─────────────────────────────────────────────────────────────┐
│ Ủy quyền phê duyệt                                        │
├─────────────────────────────────────────────────────────────┤
│ Người ủy quyền:   [dropdown: Nguyễn Văn A]                │
│                                                             │
│ Người được ủy:  [dropdown: Trần Thị B]                     │
│                                                             │
│ Thời gian:     Từ [date]  Đến [date]                     │
│                                                             │
│ Lý do:          [textarea]                                │
├─────────────────────────────────────────────────────────────┤
│                        [Hủy]  [Xác nhận ủy quyền]         │
└─────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Ủy quyền khi đi vắng |
| **Components** | `NtsComboBox`, `NtsDateRangePicker` |

---

## 5. PATTERNS PHÂN TÍCH (ANALYSIS)

### 5.1 CASH FLOW STATEMENT - Báo cáo lưu chuyển tiền tệ
```
┌─────────────────────────────────────────────────────────────┐
│ Báo cáo lưu chuyển tiền tệ - Q3/2024                     │
├─────────────────────────────────────────────────────────────┤
│ ┌─────────────────────────────────────────────────────────┐│
│ │  [Cột] [Đường] [Miền]  |  [So sánh ▼] [Export]       ││
│ └─────────────────────────────────────────────────────────┘│
│ ┌───────────────────────────────┬────────────────────────┐│
│ │          BIỂU ĐỒ              │        BẢNG          ││
│ │  ┌─────────────────────────┐   │ ┌──────────────────┐ ││
│ │  │    ╭──╮                │   │ │Q1    Q2    Q3   │ ││
│ │  │   ╭╯  ╰╮  ╭──╮       │   │ │CFO 100  110  120 │ ││
│ │  │  ╭╯    ╰╮╭╯  ╰╮      │   │ │CFI -50  -60  -40 │ ││
│ │  │ ╭╯      ╰╰╯    ╰─     │   │ │CFF -20  -30  -10 │ ││
│ │  └─────────────────────────┘   │ └──────────────────┘ ││
│ └───────────────────────────────┴────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Phân tích dòng tiền |
| **Layout** | `AppPairLayout` (Chart + Table) |
| **Components** | Chart, `NtsTGrid`, time range selector |

---

### 5.2 RECONCILIATION - Đối soát
```
┌─────────────────────────────────────────────────────────────┐
│ Đối soát ngân hàng - VCB - Tháng 09/2024                  │
├────────────────────────────┬────────────────────────────────┤
│ BANK STATEMENT            │ GENERAL LEDGER                 │
│ ┌──────────────────────┐ │ ┌────────────────────────────┐│
│ │ Date │ Desc │ Amount│ │ │ Date │ Desc │ Amount │Match ││
│ │──────│──────│───────│ │ │──────│──────│───────│──────││
│ │ 01/09│ Deposit│+100M │ │ │ 01/09│ Deposit│+100M │  ✓   ││
│ │ 02/09│ Payment│ -50M │ │ │ 02/09│ Payment│ -50M │  ✓   ││
│ │ 03/09│ TT    │  -75M │ │ │ 03/09│ TT    │  -75M │  ✓   ││
│ │ 05/09│ Fee   │   -1M │ │ │      │       │       │  ?   ││
│ └──────────────────────┘ │ └────────────────────────────┘│
├────────────────────────────┴────────────────────────────────┤
│ Số dư Ngân hàng: 100,000,000  │  Số dư Sổ cái: 99,000,000│
│ Chênh lệch: 1,000,000         │  Đối soát: 3/4 (75%)      │
└─────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Bank reconciliation |
| **Layout** | `AppCompareLayout` (2-pane side-by-side) |
| **Components** | 2x `NtsTGrid`, matching indicators |

---

### 5.3 TIME-SERIES ANALYSIS - Phân tích chuỗi thời gian
```
┌─────────────────────────────────────────────────────────────┐
│ [Single] [Compare 2] [Range] [YoY] [TTM] [Matrix]          │
├─────────────────────────────────────────────────────────────┤
│ Mode: Compare 2 periods                                    │
│ ┌─────────────────────────────────────────────────────────┐│
│ │           │ Q2/2024 │ Q3/2024 │ Delta  │ Delta%       ││
│ │───────────┼──────────┼──────────┼────────┼──────────────││
│ │ Revenue   │ 850,000  │ 920,000  │+70,000 │ +8.2%   🟢││
│ │ COGS      │ 510,000  │ 540,000  │+30,000 │ +5.9%   🟡││
│ │ Gross Pr  │ 340,000  │ 380,000  │+40,000 │+11.8%   🟢││
│ └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

| Analysis Mode | Label | Columns |
|--------------|-------|---------|
| `SINGLE` | Single period | 1 value + components |
| `COMPARE_2` | Compare 2 | Period A · B · Delta · % |
| `RANGE` | Period range | Each period as column |
| `YOY` | Year-over-year | Period · Prior Year · Delta · % |

---

### 5.4 FORECASTING - Dự báo
```
┌─────────────────────────────────────────────────────────────┐
│ Dự báo dòng tiền 12 tháng tới                            │
├─────────────────────────────────────────────────────────────┤
│ Scenario: [Base ▼] [Optimistic] [Pessimistic]               │
│ Rate: [5%] [7%] [10%]                                     │
├─────────────────────────────────────────────────────────────┤
│ Tháng    │ Thực tế │ Dự báo    │ Biên độ                │
│──────────┼──────────┼────────────┼─────────────            │
│ T8/2024  │  100M    │           │ ▓▓▓▓▓▓▓▓▓▓            │
│ T9/2024  │  110M    │           │ ▓▓▓▓▓▓▓▓▓▓▓▓         │
│ T10/2024 │          │  115M     │ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓        │
│ T11/2024 │          │  120M     │ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓       │
│─────────────────────────────────────────────────────────────│
│                    [Biểu đồ đường với confidence band]     │
└─────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Cash flow projection, what-if |
| **Layout** | `AppPairLayout` (Table + Chart) |
| **Components** | `NtsTGrid`, scenario selector, chart |

---

### 5.5 SCENARIO ANALYSIS - Phân tích kịch bản
```
┌─────────────────────────────────────────────────────────────┐
│ Phân tích độ nhạy - Lãi suất thay đổi                     │
├─────────────────────────────────────────────────────────────┤
│ Lãi suất cơ sở: [5%]  Thay đổi: [-2%] [-1%] [0%][+1%][+2%]
│ ┌─────────────────────────────────────────────────────────┐│
│ │ Scenario      │ Lãi suất │ NII    │ Net Profit │ ROE   ││
│ │───────────────┼──────────┼────────┼────────────┼───────││
│ │ Pessimistic   │    3%    │ 150B   │ 80B        │ 10%   ││
│ │ Base          │    5%    │ 180B   │ 100B       │ 12%   ││
│ │ Optimistic    │    7%    │ 210B   │ 120B       │ 14%   ││
│ └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Sensitivity analysis |
| **Components** | `NtsNumberEditor` (assumptions), `NtsTGrid` (results) |

---

## 6. PATTERNS KHÁCH HÀNG (CUSTOMER)

### 6.1 CUSTOMER PROFILE - Hồ sơ khách hàng
```
┌─────────────────────────────────────────────────────────────┐
│ [Thông tin] [Tài khoản] [Giao dịch] [Rủi ro] [Liên hệ]  │
├─────────────────────────────────────────────────────────────┤
│ ┌─────────────────────┐                                    │
│ │ 👤 NGUYỄN VĂN A    │                                    │
│ │    KHÁCH HÀNG VIP  │                                    │
│ │    Mã: KH-001      │                                    │
│ └─────────────────────┘                                    │
│                                                             │
│ Thông tin cơ bản:                                          │
│   Ngày sinh: 01/01/1980                                   │
│   Giới tính: Nam                                           │
│   CMND: 123456789                                          │
│   Địa chỉ: 123 Đường ABC, Q1, HCM                        │
│   Điện thoại: 0901234567                                  │
│   Email: nguyenvana@email.com                              │
│   Nhóm KH: VIP                                             │
│   Tình trạng: Hoạt động                                   │
├─────────────────────────────────────────────────────────────┤
│                        [Sửa]  [Khóa tài khoản]             │
└─────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Xem profile khách hàng |
| **Layout** | `AppTabbedDetailLayout` |
| **Components** | `NtsPanel`, `NtsTGrid`, tabs |

---

### 6.2 CUSTOMER SEARCH - Tìm kiếm KH
```
┌─────────────────────────────────────────────────────────────┐
│ ▼ Điều kiện tìm kiếm                                    │
├─────────────────────────────────────────────────────────────┤
│ Mã KH: [____]    Tên: [___________________]              │
│ Nhóm: [dropdown ▼]    Trạng thái: [dropdown ▼]           │
│ [Tìm kiếm]  [Nhập lại]                                   │
├─────────────────────────────────────────────────────────────┤
│ Kết quả: 25 khách hàng                                    │
│ ┌─────────────────────────────────────────────────────────┐│
│ │ ☐ Mã    │ Tên            │ Nhóm    │ Số dư │ Trạng thái││
│ │ ☑ KH-001│ Nguyễn Văn A   │ VIP      │ 100M  │ Hoạt động││
│ │ ☑ KH-002│ Trần Thị B     │ Thường   │  50M  │ Hoạt động││
│ └─────────────────────────────────────────────────────────┘│
│ [Xem chi tiết]  [Xuất Excel]                             │
└─────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Tìm kiếm, phân loại KH |
| **Layout** | `AppInquiryLayout` |
| **Components** | `NtsTGrid` với selection |

---

### 6.3 ACCOUNT RELATIONSHIPS - Quan hệ tài khoản
```
┌─────────────────────────────────────────────────────────────┐
│ Quan hệ tài khoản - Công ty ABC                          │
├─────────────────────────────────────────────────────────────┤
│ ┌─────────────────┐                                       │
│ │ 👥 Công ty ABC  │                                       │
│ │    [ROOT]       │                                       │
│ │    └─🏦 TK 001 │ (Tài khoản chính)                    │
│ │    └─🏦 TK 002 │ (Tài khoản phụ)                      │
│ │    └─👥 CN HCM  │ (Chi nhánh)                         │
│ │        └─🏦003  │ (TK chi nhánh)                      │
│ └─────────────────┘                                       │
│                                                             │
│ Chi tiết:                                                  │
│   Loại quan hệ: Công ty mẹ - Con                         │
│   Tỷ lệ sở hữu: 100%                                     │
└─────────────────────────────────────────────────────────────┘
```

| Property | Value |
|----------|-------|
| **Khi nào dùng** | Corporate group, joint accounts |
| **Layout** | `AppMasterDetailLayout` (tree + detail) |
| **Components** | `NtsTreeView`, `NtsTGrid` |

---

## 7. COMPONENT MAPPING

### 7.1 Layout Components

| Pattern | Component | Usage |
|---------|-----------|-------|
| Standard page | `AppPageLayout` | Default (64 lần) |
| Form page | `AppFormLayout` | Registration, settings (29 lần) |
| Master-detail | `AppMasterDetailLayout` | List + detail (15 lần) |
| Dashboard | `AppDashboardLayout` | KPIs (7 lần) |
| Inquiry | `AppInquiryLayout` | Search + results (3 lần) |
| Compare | `AppCompareLayout` | Reconciliation (1 lần) |
| Tabbed | `AppTabbedDetailLayout` | Multi-aspect (1 lần) |

### 7.2 Form Controls

| Data Type | Must Use | Never Use |
|-----------|----------|-----------|
| Số tiền | `NtsNumberEditor` | `<input type="text">` |
| Ngày | `NtsDatePicker` / `NtsDateRangePicker` | HTML date |
| Dropdown | `NtsComboBox` | `<select>` |
| Label | `NtsFormLabel` | `<label>` |
| Bảng | `NtsTGrid` | `<table v-for>` |

### 7.3 Buttons

| Action | Variant | Convention |
|--------|---------|-----------|
| Tạo mới | `primary` | `NtsButton` |
| Lưu (Settings) | — | `NtsButtonLink` |
| Hủy | `default` | `NtsButton` |
| Xóa | `danger` | `NtsButton` |
| Export | `default` | `NtsButton` |

---

## 8. DESIGN RULES

### 8.1 KPI Tone Colors (SSOT)

| Tone | Meaning | Border-left | Delta |
|------|---------|------------|-------|
| `up` 🟢 | Tốt/Healthy | `#007c58` | Green |
| `down` 🔴 | Xấu/Risky | `#9b1c1c` | Red |
| `warn` 🟡 | Cảnh báo | `#c9a227` | Yellow |
| `neutral` ⚪ | Không dữ liệu | Default | Gray |

### 8.2 Number Formatting

```typescript
// Tiền tệ (VND)
formatCurrency(1234567890) // → "1,234,567,890 đ"

// Phần trăm
formatPercent(0.12) // → "12%"

// Số lớn
formatLarge(1200000000000) // → "1.2T"
formatLarge(850000000000)   // → "850B"
```

### 8.3 Status Badges

```html
<!-- Hoạt động -->
<span class="badge badge--success">Hoạt động</span>

<!-- Chờ xử lý -->
<span class="badge badge--warning">Đang xử lý</span>

<!-- Khóa -->
<span class="badge badge--danger">Khóa</span>

<!-- Hết hiệu lực -->
<span class="badge badge--muted">Hết hiệu lực</span>
```

---

## APPENDIX: Pattern → Screen Examples

| Pattern | Screen ID | Description |
|---------|-----------|-------------|
| Account Inquiry | `fn-acc-001` | Tra cứu tài khoản |
| Transaction | `fn-tx-001` | Giao dịch |
| Transfer | `fn-pay-001` | Chuyển khoản |
| Journal Entry | `fn-gl-001` | Bút toán |
| Budget | `fn-budget-001` | Ngân sách |
| Tax | `fn-tax-001` | Thuế |
| Dashboard | `fov001/a` | Dashboard tổng quan |
| Reconciliation | `fn-rec-001` | Đối soát |
| Approval | `fn-approval-001` | Phê duyệt |

---

*Document: Financial App Design Patterns Guide*
*Stack: Vue 3 + UK Vue Components*
*Version: 1.0 - 2026-09*
