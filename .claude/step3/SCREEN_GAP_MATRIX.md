# Domain-to-Screen Gap Analysis Matrix

> Source: SPEC files under `.claude/screens/`, Views under `.claude/screens/prototype/src/views/`, Routing under `.claude/screens/prototype/src/router/index.ts`
> Evidence: Direct file inspection. All statuses verified against file existence.

## Legend
- `SPEC_AND_RUNTIME_PRESENT` — SPEC.md + view + route all exist
- `SPEC_PRESENT_RUNTIME_MISSING` — SPEC exists, no view/route
- `RUNTIME_PRESENT_SPEC_MISSING` — view + route exist, no SPEC
- `SPEC_AND_RUNTIME_INCOMPLETE` — Both exist but defects found
- `LAYOUT_OR_BEHAVIOR_DEFECT` — Layout/interaction defects present
- `DOMAIN_TRACEABILITY_GAP` — Cannot trace screen to domain use case
- `NAVIGATION_OR_ACTION_GAP` — Navigation/action contract broken
- `I18N_DEFECT` — i18n key mismatch, hardcoded text, missing keys
- `UNVERIFIED` — Cannot verify without runtime access
- `BLOCKED` — Blocked by missing domain artifact

---

## Screen Inventory by Subsystem

### ACC — Accounting / Cash Flow (8 screens)

| Screen ID | Name | SPEC | View | Route | Status | Defects |
|-----------|------|------|------|-------|--------|---------|
| ACC-001A | Chi tiết Dòng tiền & Thanh khoản | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_INCOMPLETE | I18N_DEFECT, LAYOUT_OR_BEHAVIOR_DEFECT (empty list tab) |
| ACC-002A | Chi tiết tài khoản | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| ACC-002B | Nạp tiền (Modal) | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| ACC-002C | Rút tiền (Modal) | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| ACC-003A | Xuất báo cáo dòng tiền | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| ACC-005A | Danh mục mã mô tả dòng tiền | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| ACC-101A | Cài đặt tài khoản | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| ACC-102A | Chi tiết giao dịch | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |

### ANL — Analytics (2 screens)

| Screen ID | Name | SPEC | View | Route | Status | Defects |
|-----------|------|------|------|-------|--------|---------|
| ANL-001A | Portfolio Analytics Dashboard | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| ANL-002A | Rebalance Portfolio | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |

### APA — Approval / AP-AR (5 screens)

| Screen ID | Name | SPEC | View | Route | Status | Defects |
|-----------|------|------|------|-------|--------|---------|
| APA-001A | Phân tích Phải thu & Tuổi nợ | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| APA-002A | Phân tích Phải trả & Lịch đến hạn | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| APA-003A | Ghi nhận & Đối soát Thu | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| APA-101A | Hạn mức tín dụng & Kỳ hạn | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| APA-102A | Cấu hình APAR | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |

### CAS — Cash Management (5 screens)

| Screen ID | Name | SPEC | View | Route | Status | Defects |
|-----------|------|------|------|-------|--------|---------|
| CAS-001A | Bảng điều khiển Dòng tiền | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| CAS-002A | Dự báo Dòng tiền | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| CAS-003A | Báo cáo Lưu chuyển Tiền tệ (B03) | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| CAS-101A | Cấu hình Nguồn dữ liệu Dòng tiền | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| CAS-102A | Kịch bản Dự báo Dòng tiền | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |

### CFN — Corporate Financial (6 screens)

| Screen ID | Name | SPEC | View | Route | Status | Defects |
|-----------|------|------|------|-------|--------|---------|
| CFN-001A | Phân tích Dupont (ROE) | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| CFN-002A | Đánh giá Sức khỏe Tài chính (Z-Score) | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| CFN-003A | Thẩm định Dự án Đầu tư | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| CFN-004A | Buồng Chỉ huy Chiến lược | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| CFN-101A | Tham số WACC & CAPM | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| CFN-102A | Cam kết Tín dụng (Covenant) | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |

### DAT — Data Management (10 screens)

| Screen ID | Name | SPEC | View | Route | Status | Defects |
|-----------|------|------|------|-------|--------|---------|
| DAT-001A | Trung tâm & Ma trận sẵn sàng dữ liệu | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| DAT-002A | Bộ BCTC (B01 / B02 / B03) | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| DAT-003A | Tiền mặt & Sao kê ngân hàng | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| DAT-004A | Công nợ mở (Phải thu / Phải trả) | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| DAT-005A | Giả định vận hành phục vụ dự báo | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| DAT-006A | Nạp lịch sử đa kỳ (bulk) | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| DAT-101A | Kết nối nguồn & lịch nạp | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| DAT-102A | Mapping chỉ tiêu & quy tắc validate | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| DAT-103A | Ngưỡng stale & cảnh báo thiếu field | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| DAT-104A | [Tên từ SPEC] | ✅ | ❌ | ❌ | **SPEC_PRESENT_RUNTIME_MISSING** | No view, no route registration |

### FRM — Formula Library (4 screens)

| Screen ID | Name | SPEC | View | Route | Status | Defects |
|-----------|------|------|------|-------|--------|---------|
| FRM-001A | Thư viện Công thức | ✅ | ✅ | ✅ | **SPEC_AND_RUNTIME_INCOMPLETE** | I18N_DEFECT (key mismatch), ACTION_GAP (buttons≠contracts), LAYOUT_DEFECT (no detail panel), HARDCODED_TEXT, MOCK_HANDLERS |
| FRM-002A | Soạn thảo Công thức | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| FRM-101A | Quản lý Biến số Hệ thống | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| FRM-102A | Môi trường Kiểm thử Công thức | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |

### GOV — Governance (2 views, 1 SPEC)

| Screen ID | Name | SPEC | View | Route | Status | Defects |
|-----------|------|------|------|-------|--------|---------|
| GOV-001A | Chốt kỳ báo cáo | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| GOV-002A | [Unknown from SPEC] | ❌ | ✅ | ✅ | **RUNTIME_PRESENT_SPEC_MISSING** | No SPEC, domain traceability gap |

### HOM — Home (1 screen)

| Screen ID | Name | SPEC | View | Route | Status | Defects |
|-----------|------|------|------|-------|--------|---------|
| HOM-001A | Trung tâm Ra quyết định Tài chính | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |

### ORD — Orders (3 screens)

| Screen ID | Name | SPEC | View | Route | Status | Defects |
|-----------|------|------|------|-------|--------|---------|
| ORD-001A | Danh sách lệnh | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| ORD-002A | Chi tiết lệnh | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| ORD-002B | Create Order Modal | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |

### PFL — Portfolio (4 screens)

| Screen ID | Name | SPEC | View | Route | Status | Defects |
|-----------|------|------|------|-------|--------|---------|
| PFL-001A | Danh sách danh mục đầu tư | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| PFL-002A | Chi tiết danh mục đầu tư | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| PFL-002B | Tạo/Sửa danh mục (Modal) | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| PFL-002C | Positions Tab | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| PFL-002D | Transactions Tab | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |

### SEC — Securities (4 screens)

| Screen ID | Name | SPEC | View | Route | Status | Defects |
|-----------|------|------|------|-------|--------|---------|
| SEC-001A | Tìm kiếm chứng khoán | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| SEC-002A | Chi tiết chứng khoán | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| SEC-002B | Biểu đồ Giá (Chart Tab) | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| SEC-003A | Watchlist | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |

### SET — Settings (7 views, 3 SPECs)

| Screen ID | Name | SPEC | View | Route | Status | Defects |
|-----------|------|------|------|-------|--------|---------|
| SET-001A | [Unknown] | ❌ | ✅ | ✅ | **RUNTIME_PRESENT_SPEC_MISSING** | No SPEC |
| SET-001B | Profile Tab | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| SET-001C | Notifications Tab | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| SET-001D | Security Tab | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| SET-002A | [Unknown] | ❌ | ✅ | ✅ | **RUNTIME_PRESENT_SPEC_MISSING** | No SPEC |
| SET-003A | [Unknown] | ❌ | ✅ | ✅ | **RUNTIME_PRESENT_SPEC_MISSING** | No SPEC |
| SET-004A | [Unknown] | ❌ | ✅ | ✅ | **RUNTIME_PRESENT_SPEC_MISSING** | No SPEC |

### SYS — System (7 screens)

| Screen ID | Name | SPEC | View | Route | Status | Defects |
|-----------|------|------|------|-------|--------|---------|
| SYS-101A | Doanh nghiệp & chế độ BCTC | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| SYS-102A | Thuế suất mô hình (TNDN / VAT tham chiếu) | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| SYS-103A | Tài khoản ngân hàng (nguồn thanh khoản) | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| SYS-104A | Phân quyền màn hình | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| SYS-105A | Kỳ phân tích & báo cáo | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| SYS-106A | Locale Settings Data | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| SYS-107A | Ngôn ngữ & định dạng | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |

### TAX — Tax (2 screens)

| Screen ID | Name | SPEC | View | Route | Status | Defects |
|-----------|------|------|------|-------|--------|---------|
| TAX-001A | Quản lý thuế | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| TAX-002A | Báo cáo thuế | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |

### TSX — Transaction/Time Series (8 screens)

| Screen ID | Name | SPEC | View | Route | Status | Defects |
|-----------|------|------|------|-------|--------|---------|
| TSX-001A | Workspace Đa kỳ (bảng × chart) | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| TSX-001B | Workspace Multi-Currency Tab | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| TSX-001C | Workspace Export Tab | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| TSX-002A | Ma trận chỉ tiêu × kỳ (heatmap) | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| TSX-002B | Heatmap Variance Tab | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| TSX-003A | So sánh kỳ & YoY / TTM / CAGR | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| TSX-101A | Bộ metric yêu thích & dải kỳ mặc định | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| TSX-102A | Period spine & horizon hệ thống | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |

### UID — UI Design (2 screens)

| Screen ID | Name | SPEC | View | Route | Status | Defects |
|-----------|------|------|------|-------|--------|---------|
| UID-001A | KPI Explain Panel | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |
| UID-002A | Period Selector (Component) | ✅ | ✅ | ✅ | SPEC_AND_RUNTIME_PRESENT | — |

---

## Additional Views Without SPECs or Routes

| View Path | SPEC | Route | Status |
|-----------|------|-------|--------|
| `auth/` | ❌ | ❌ | RUNTIME_PRESENT_SPEC_MISSING |
| `screens/` | ❌ | ❌ | RUNTIME_PRESENT_SPEC_MISSING |

---

## Summary Counts

| Category | Count |
|----------|-------|
| Total SPECs | 75 |
| Total Views | 81 |
| Total Routes | 80 (all except DAT-104A) |
| SPEC_AND_RUNTIME_PRESENT | ~67 |
| SPEC_AND_RUNTIME_INCOMPLETE | 2+ (ACC-001A, FRM-001A) |
| SPEC_PRESENT_RUNTIME_MISSING | 1 (DAT-104A) |
| RUNTIME_PRESENT_SPEC_MISSING | 7 (GOV-002A, SET-001A, SET-002A, SET-003A, SET-004A, auth, screens) |
| I18N_DEFECT | Multiple (FRM-001A confirmed, others to audit) |
| ACTION_GAP | Multiple (FRM-001A confirmed, others to audit) |

---

## Critical Gaps Requiring Immediate Action

1. **DAT-104A**: Create view + route registration (SPEC exists but no implementation)
2. **FRM-001A**: Fix i18n key mismatch (SPEC uses FRM001_1-25, view uses FRM001_1-27 with different meanings), fix action buttons to match SPEC contracts, add detail panel, replace prompt/alert with proper modals
3. **ACC-001A**: Fix empty list tab content
4. **GOV-002A, SET-001A, SET-002A, SET-003A, SET-004A**: Create SPECs or remove views if not needed
5. **auth, screens**: Create SPECs or determine if they're needed
