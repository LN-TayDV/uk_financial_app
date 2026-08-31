# FIN019 — Business / Content Spec (Screen)

> SPA hash: `MAIN-DATA-03` · Role: `intake` · **Không mô tả layout** (xem `FIN019-doc.md`)  
> Depth-5: W1:inventory-ok · W3:R5-R17-R18-checked · W4:id-scheme+FIN019 · W5:baseline-consistent

## Screen Metadata

| Field | Value |
|-------|-------|
| Screen ID | FIN019 |
| SPA Hash | MAIN-DATA-03 |
| Screen Name | Sao kê / tiền mặt đã đủ mới để tin số dư trên tình hình DN chưa? |
| Business Purpose | Surface `intake` — đọc/quyết định/nạp/cấu hình theo Role Map |
| Owner | Product BA / CFO track (demo) |
| Permission | role:viewer+ (demo open) |

---

## Item Definition

### FIN019-001 — Screen question (H1)

| Field | Value |
|---|---|
| ID | FIN019-001 |
| Tên | Screen question (H1) |
| Business Meaning | Câu hỏi quyết định / mục đích surface |
| Control Type | heading |
| Data Type | string |
| Source | markup |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | — |
| Example | Sao kê / tiền mặt đã đủ mới để tin số dư trên tình hình DN chưa? |
| Business Rule | Một H1 / màn |
| Related Items | — |

### FIN019-002 — Period label

| Field | Value |
|---|---|
| ID | FIN019-002 |
| Tên | Period label |
| Business Meaning | Kỳ dữ liệu đang xem |
| Control Type | text |
| Data Type | periodId |
| Source | FdTimeContext / data-dd-period |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | Via timebar/SET-SYS-05 |
| ReadOnly | Display |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | — |
| Example | Quý II/2026 |
| Business Rule | — |
| Related Items | FIN019-003 |

### FIN019-003 — Table:data:1

| Field | Value |
|---|---|
| ID | FIN019-003 |
| Tên | Table:data:1 |
| Business Meaning | Bảng dữ liệu kiểm chứng |
| Control Type | grid |
| Data Type | table |
| Source | demo-series |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | Ngân hàng | Số TK | Số dư | Ngày cắt số | Nguồn | Trạng thái |
| Example | Ngân hàng, Số TK, Số dư |
| Business Rule | — |
| Related Items | FIN019-004 |

### FIN019-004 — Col:Ngân hàng

| Field | Value |
|---|---|
| ID | FIN019-004 |
| Tên | Col:Ngân hàng |
| Business Meaning | Cột Ngân hàng của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN019-005 — Col:Số TK

| Field | Value |
|---|---|
| ID | FIN019-005 |
| Tên | Col:Số TK |
| Business Meaning | Cột Số TK của bảng data |
| Control Type | grid-column |
| Data Type | number|string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN019-006 — Col:Số dư

| Field | Value |
|---|---|
| ID | FIN019-006 |
| Tên | Col:Số dư |
| Business Meaning | Cột Số dư của bảng data |
| Control Type | grid-column |
| Data Type | number|string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN019-007 — Col:Ngày cắt số

| Field | Value |
|---|---|
| ID | FIN019-007 |
| Tên | Col:Ngày cắt số |
| Business Meaning | Cột Ngày cắt số của bảng data |
| Control Type | grid-column |
| Data Type | number|string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN019-008 — Col:Nguồn

| Field | Value |
|---|---|
| ID | FIN019-008 |
| Tên | Col:Nguồn |
| Business Meaning | Cột Nguồn của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN019-009 — Col:Trạng thái

| Field | Value |
|---|---|
| ID | FIN019-009 |
| Tên | Col:Trạng thái |
| Business Meaning | Cột Trạng thái của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN019-010 — Table:data:2

| Field | Value |
|---|---|
| ID | FIN019-010 |
| Tên | Table:data:2 |
| Business Meaning | Bảng dữ liệu kiểm chứng |
| Control Type | grid |
| Data Type | table |
| Source | demo-series |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | Ngày GD | Tài khoản | Nội dung | Thu | Chi | Số dư sau GD | Nguồn |
| Example | Ngày GD, Tài khoản, Nội dung |
| Business Rule | — |
| Related Items | FIN019-011 |

### FIN019-011 — Col:Ngày GD

| Field | Value |
|---|---|
| ID | FIN019-011 |
| Tên | Col:Ngày GD |
| Business Meaning | Cột Ngày GD của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN019-012 — Col:Tài khoản

| Field | Value |
|---|---|
| ID | FIN019-012 |
| Tên | Col:Tài khoản |
| Business Meaning | Cột Tài khoản của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN019-013 — Col:Nội dung

| Field | Value |
|---|---|
| ID | FIN019-013 |
| Tên | Col:Nội dung |
| Business Meaning | Cột Nội dung của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN019-014 — Col:Thu

| Field | Value |
|---|---|
| ID | FIN019-014 |
| Tên | Col:Thu |
| Business Meaning | Cột Thu của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN019-015 — Col:Chi

| Field | Value |
|---|---|
| ID | FIN019-015 |
| Tên | Col:Chi |
| Business Meaning | Cột Chi của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN019-016 — Col:Số dư sau GD

| Field | Value |
|---|---|
| ID | FIN019-016 |
| Tên | Col:Số dư sau GD |
| Business Meaning | Cột Số dư sau GD của bảng data |
| Control Type | grid-column |
| Data Type | number|string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN019-017 — Col:Nguồn

| Field | Value |
|---|---|
| ID | FIN019-017 |
| Tên | Col:Nguồn |
| Business Meaning | Cột Nguồn của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN019-018 — Table:data:3

| Field | Value |
|---|---|
| ID | FIN019-018 |
| Tên | Table:data:3 |
| Business Meaning | Bảng dữ liệu kiểm chứng |
| Control Type | grid |
| Data Type | table |
| Source | demo-series |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | Thời điểm | File / Nguồn | Ngày cắt số | Người thực hiện | Phạm vi | Lệch BCTC–NH | Trạng thái | Thao tác |
| Example | Thời điểm, File / Nguồn, Ngày cắt số |
| Business Rule | — |
| Related Items | — |

### FIN019-019 — Col:Thời điểm

| Field | Value |
|---|---|
| ID | FIN019-019 |
| Tên | Col:Thời điểm |
| Business Meaning | Cột Thời điểm của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN019-020 — Col:File / Nguồn

| Field | Value |
|---|---|
| ID | FIN019-020 |
| Tên | Col:File / Nguồn |
| Business Meaning | Cột File / Nguồn của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN019-021 — Col:Ngày cắt số

| Field | Value |
|---|---|
| ID | FIN019-021 |
| Tên | Col:Ngày cắt số |
| Business Meaning | Cột Ngày cắt số của bảng data |
| Control Type | grid-column |
| Data Type | number|string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN019-022 — Col:Người thực hiện

| Field | Value |
|---|---|
| ID | FIN019-022 |
| Tên | Col:Người thực hiện |
| Business Meaning | Cột Người thực hiện của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN019-023 — Col:Phạm vi

| Field | Value |
|---|---|
| ID | FIN019-023 |
| Tên | Col:Phạm vi |
| Business Meaning | Cột Phạm vi của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN019-024 — Col:Lệch BCTC–NH

| Field | Value |
|---|---|
| ID | FIN019-024 |
| Tên | Col:Lệch BCTC–NH |
| Business Meaning | Cột Lệch BCTC–NH của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN019-025 — Col:Trạng thái

| Field | Value |
|---|---|
| ID | FIN019-025 |
| Tên | Col:Trạng thái |
| Business Meaning | Cột Trạng thái của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |

### FIN019-026 — Col:Thao tác

| Field | Value |
|---|---|
| ID | FIN019-026 |
| Tên | Col:Thao tác |
| Business Meaning | Cột Thao tác của bảng data |
| Control Type | grid-column |
| Data Type | string |
| Source | row model |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | FdMoney / locale VI when numeric |
| Example | — |
| Business Rule | — |
| Related Items | — |


---

## Business Actions

### Action — NavigateIn

| Field | Value |
|---|---|
| Action Name | NavigateIn |
| Trigger | hash #MAIN-DATA-03 / sidebar |
| Input | screen id |
| Business Logic | Activate screen-section; declutter; refresh ProductModals |
| Validation | — |
| Output | L1 rendered |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:2026-Q2 ✎

| Field | Value |
|---|---|
| Action Name | button:2026-Q2 ✎ |
| Trigger | a «2026-Q2 ✎» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:chọn file từ máy tính

| Field | Value |
|---|---|
| Action Name | button:chọn file từ máy tính |
| Trigger | a «chọn file từ máy tính» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Tải file mẫu

| Field | Value |
|---|---|
| Action Name | button:Tải file mẫu |
| Trigger | a «Tải file mẫu» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — primary:Import CSV/JSON

| Field | Value |
|---|---|
| Action Name | primary:Import CSV/JSON |
| Trigger | button «Import CSV/JSON» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Nạp số ngân hàng

| Field | Value |
|---|---|
| Action Name | button:Nạp số ngân hàng |
| Trigger | button «Nạp số ngân hàng» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Publish nháp

| Field | Value |
|---|---|
| Action Name | button:Publish nháp |
| Trigger | button «Publish nháp» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Danh sách TK

| Field | Value |
|---|---|
| Action Name | button:Danh sách TK |
| Trigger | button «Danh sách TK» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Giao dịch

| Field | Value |
|---|---|
| Action Name | button:Giao dịch |
| Trigger | button «Giao dịch» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Lịch sử import

| Field | Value |
|---|---|
| Action Name | button:Lịch sử import |
| Trigger | button «Lịch sử import» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Lọc

| Field | Value |
|---|---|
| Action Name | button:Lọc |
| Trigger | button «Lọc» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Xuất Excel

| Field | Value |
|---|---|
| Action Name | button:Xuất Excel |
| Trigger | button «Xuất Excel» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Xem chi tiết

| Field | Value |
|---|---|
| Action Name | button:Xem chi tiết |
| Trigger | button «Xem chi tiết» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Thử lại

| Field | Value |
|---|---|
| Action Name | button:Thử lại |
| Trigger | button «Thử lại» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Xem chi tiết

| Field | Value |
|---|---|
| Action Name | button:Xem chi tiết |
| Trigger | button «Xem chi tiết» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Xem chi tiết

| Field | Value |
|---|---|
| Action Name | button:Xem chi tiết |
| Trigger | button «Xem chi tiết» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Xem chi tiết

| Field | Value |
|---|---|
| Action Name | button:Xem chi tiết |
| Trigger | button «Xem chi tiết» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Xuất dữ liệu (Excel)

| Field | Value |
|---|---|
| Action Name | button:Xuất dữ liệu (Excel) |
| Trigger | button «Xuất dữ liệu (Excel)» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Xuất lỗi

| Field | Value |
|---|---|
| Action Name | button:Xuất lỗi |
| Trigger | button «Xuất lỗi» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Mở SET-CF-01

| Field | Value |
|---|---|
| Action Name | button:Mở SET-CF-01 |
| Trigger | a «Mở SET-CF-01» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:✕

| Field | Value |
|---|---|
| Action Name | button:✕ |
| Trigger | button «✕» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Đóng

| Field | Value |
|---|---|
| Action Name | button:Đóng |
| Trigger | button «Đóng» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |


---

## Business Workflow

NavigateIn
↓
Validate route + role chrome
↓
Load demo dataset for periodId
↓
Map → Position / tables
↓
Compute status badges
↓
Update View (L1)
↓
Save Cache (FdTimeContext / section memory)
↓
Return Result (ready)

TimeApply (if any)
↓
Validate range
↓
Reload series slice
↓
Recalc derived metrics
↓
Update View
↓
Return Result

---

## Data Interaction

No cross-field demo interactions beyond NavigateIn.

### Modal handoff (không “đồng bộ”)

| Direction | Trigger | Data | Mapping | Refresh | Conflict | Rollback |
|-----------|---------|------|---------|---------|----------|----------|
| Screen → FIN019A/B/C/D | Open action | Read-only snapshot: periodId, position rows, question | Modal state init keys = snapshot copy | Modal refresh only | Modal edits không ghi L1 | Đóng modal = drop modal state |
| FIN019B → Screen | (Demo) không Commit | — | — | L1 không đổi | — | N/A |
| FIN019C → Screen | Đóng | — | — | L1 giữ nguyên | — | N/A |

---

## State Management

| State | UI effect |
|-------|-----------|
| Loading | Time status busy; tables optionally skeleton |
| Ready | Content interactive |
| DirtyTime | Preset/controls changed trước Apply |
| Applied | After TimeApply |
| ModalOpen-* | L1 inert under overlay; modal has own state |
| Failed | Error status on timebar |
| Readonly | Demo tables readonly |

---

## Validation Rules

| Layer | Rule |
|-------|------|
| Frontend | from ≤ to; grain allowed; slider min/max |
| Backend | N/A demo (client) |
| Cross Field | RANGE requires from+to |
| Business | Domain series length (CF 13W / APAR 24M / CFO 8Q) |
| Permission | Action hidden if role < viewer (prod) |

---

## Error Messages

| Trigger | Code | Message | Recovery |
|---------|------|---------|----------|
| from > to | ERR_TIME_RANGE | Khoảng thời gian không hợp lệ | Sửa from/to rồi Áp dụng |
| Missing period | ERR_PERIOD | Chưa chọn kỳ | Mở SET-SYS-05 / asOf |
| Chart fail | ERR_CHART | Không vẽ được biểu đồ | Resize / reload |

---

## Business Rules

1. Role `intake` quyết định chrome (không gắn Decision giả lên Setting).  
2. L1 không hash-jump (R5).  
3. Evidence/sim không nằm active L1 khi đã park (R17).  
4. Neo CT chỉ attribute / Explain — không jargon L1 (R16).  
5. Spec pack này độc lập với modal packs FIN019A–D (R26).

---

## Data Source

| Source | Use |
|--------|-----|
| Markup `_src/screens/MAIN-DATA-03` | Structure + demo rows |
| screen.js (nếu có) | Sim formulas |
| FdTimeContext | period / grain / range |
| formulas-map (#n) | CT neo |
| Local state | section memory |
| Cache | browser memory session |

---

## Events

| Event | Handler intent |
|-------|----------------|
| onLoad | declutter + refresh |
| onHashChange | NavigateIn |
| onClick Apply | TimeApply |
| onClick open-* | Open modal pack |
| onChange time controls | DirtyTime |
| onResize | fit tables/charts |
| onClose modal | drop modal state |

---

## CRUD Matrix

| Item | C | R | U | D | Execute | Approve |
|------|---|---|---|---|---------|---------|
| Position rows | — | ✓ | — | — | — | — |
| Time fields | — | ✓ | ✓ | — | Apply | — |
| Sim sliders | — | ✓ | ✓ (modal) | — | Recalc | — |
| Evidence tables | — | ✓ | — | — | Export* | — |

\* Export chỉ khi surface có action Xuất.

---

## Dependency Matrix

Time controls → TimeApply → Grids → Charts → Status  
OpenSim → Modal FIN019B state (independent)  
OpenSupport → Modal FIN019C state (independent)  
CloseModal → L1 unchanged (unless future Commit contract)

## Composition (Intake grammar)
H1 hỏi · ctx 1 đoạn · Vùng nạp (Ngày tham chiếu + Import/Feed/Publish) · Board metrics 1 hàng · banner · tabs chi tiết.

## Four sentences (L1 bắt buộc)

1. **Hỏi gì?** Số dư và giao dịch ngân hàng đã đủ để đối chiếu tiền chưa?
2. **Ảnh hưởng Decision/màn nào?** Thanh khoản → Tiền & thanh khoản
3. **Tham số/số SSOT đang sửa?** Số dư TK NH · lệch TIEN vs BCTC
4. **Việc tiếp theo?** Import/Feed → Publish nháp — đối chiếu tiền.
