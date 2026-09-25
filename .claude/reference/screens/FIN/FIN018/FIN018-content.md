# FIN018 — Business / Content Spec (Screen)

> SPA hash: `MAIN-DATA-02` · Role: `intake` · **Không mô tả layout** (xem `FIN018-doc.md`)  
> Depth-5: W1:inventory-ok · W3:R5-R17-R18-checked · W4:id-scheme+FIN018 · W5:baseline-consistent

## Screen Metadata

| Field | Value |
|-------|-------|
| Screen ID | FIN018 |
| SPA Hash | MAIN-DATA-02 |
| Screen Name | Bộ BCTC đa kỳ đã sẵn sàng làm nền time-series chưa? |
| Business Purpose | Surface `intake` — đọc/quyết định/nạp/cấu hình theo Role Map |
| Owner | Product BA / CFO track (demo) |
| Permission | role:viewer+ (demo open) |

---

## Item Definition

### FIN018-001 — Screen question (H1)

| Field | Value |
|---|---|
| ID | FIN018-001 |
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
| Example | Bộ BCTC đa kỳ đã sẵn sàng làm nền time-series chưa? |
| Business Rule | Một H1 / màn |
| Related Items | — |

### FIN018-002 — Period label

| Field | Value |
|---|---|
| ID | FIN018-002 |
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
| Related Items | FIN018-003 |

### FIN018-003 — Table:data:1

| Field | Value |
|---|---|
| ID | FIN018-003 |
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
| Format | code | Nhãn VN | Giá trị | Dùng cho | Lỗi |
| Example | code, Nhãn VN, Giá trị |
| Business Rule | — |
| Related Items | FIN018-004 |

### FIN018-004 — Col:code

| Field | Value |
|---|---|
| ID | FIN018-004 |
| Tên | Col:code |
| Business Meaning | Cột code của bảng data |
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

### FIN018-005 — Col:Nhãn VN

| Field | Value |
|---|---|
| ID | FIN018-005 |
| Tên | Col:Nhãn VN |
| Business Meaning | Cột Nhãn VN của bảng data |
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

### FIN018-006 — Col:Giá trị

| Field | Value |
|---|---|
| ID | FIN018-006 |
| Tên | Col:Giá trị |
| Business Meaning | Cột Giá trị của bảng data |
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

### FIN018-007 — Col:Dùng cho

| Field | Value |
|---|---|
| ID | FIN018-007 |
| Tên | Col:Dùng cho |
| Business Meaning | Cột Dùng cho của bảng data |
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

### FIN018-008 — Col:Lỗi

| Field | Value |
|---|---|
| ID | FIN018-008 |
| Tên | Col:Lỗi |
| Business Meaning | Cột Lỗi của bảng data |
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

### FIN018-009 — Table:data:2

| Field | Value |
|---|---|
| ID | FIN018-009 |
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
| Format | Chỉ tiêu | Số cuối kỳ |
| Example | Chỉ tiêu, Số cuối kỳ |
| Business Rule | — |
| Related Items | FIN018-010 |

### FIN018-010 — Col:Chỉ tiêu

| Field | Value |
|---|---|
| ID | FIN018-010 |
| Tên | Col:Chỉ tiêu |
| Business Meaning | Cột Chỉ tiêu của bảng data |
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

### FIN018-011 — Col:Số cuối kỳ

| Field | Value |
|---|---|
| ID | FIN018-011 |
| Tên | Col:Số cuối kỳ |
| Business Meaning | Cột Số cuối kỳ của bảng data |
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

### FIN018-012 — Table:data:3

| Field | Value |
|---|---|
| ID | FIN018-012 |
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
| Format | Mã | Nhãn VN | Giá trị | Đơn vị | Pack bắt buộc | Nguồn cột | Δ% kỳ trước | Lỗi |
| Example | Mã, Nhãn VN, Giá trị |
| Business Rule | — |
| Related Items | FIN018-013 |

### FIN018-013 — Col:Mã

| Field | Value |
|---|---|
| ID | FIN018-013 |
| Tên | Col:Mã |
| Business Meaning | Cột Mã của bảng data |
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

### FIN018-014 — Col:Nhãn VN

| Field | Value |
|---|---|
| ID | FIN018-014 |
| Tên | Col:Nhãn VN |
| Business Meaning | Cột Nhãn VN của bảng data |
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

### FIN018-015 — Col:Giá trị

| Field | Value |
|---|---|
| ID | FIN018-015 |
| Tên | Col:Giá trị |
| Business Meaning | Cột Giá trị của bảng data |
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

### FIN018-016 — Col:Đơn vị

| Field | Value |
|---|---|
| ID | FIN018-016 |
| Tên | Col:Đơn vị |
| Business Meaning | Cột Đơn vị của bảng data |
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

### FIN018-017 — Col:Pack bắt buộc

| Field | Value |
|---|---|
| ID | FIN018-017 |
| Tên | Col:Pack bắt buộc |
| Business Meaning | Cột Pack bắt buộc của bảng data |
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

### FIN018-018 — Col:Nguồn cột

| Field | Value |
|---|---|
| ID | FIN018-018 |
| Tên | Col:Nguồn cột |
| Business Meaning | Cột Nguồn cột của bảng data |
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

### FIN018-019 — Col:Δ% kỳ trước

| Field | Value |
|---|---|
| ID | FIN018-019 |
| Tên | Col:Δ% kỳ trước |
| Business Meaning | Cột Δ% kỳ trước của bảng data |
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

### FIN018-020 — Col:Lỗi

| Field | Value |
|---|---|
| ID | FIN018-020 |
| Tên | Col:Lỗi |
| Business Meaning | Cột Lỗi của bảng data |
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

### FIN018-021 — Table:data:4

| Field | Value |
|---|---|
| ID | FIN018-021 |
| Tên | Table:data:4 |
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
| Format | Chỉ tiêu | Số tiền |
| Example | Chỉ tiêu, Số tiền |
| Business Rule | — |
| Related Items | FIN018-022 |

### FIN018-022 — Col:Chỉ tiêu

| Field | Value |
|---|---|
| ID | FIN018-022 |
| Tên | Col:Chỉ tiêu |
| Business Meaning | Cột Chỉ tiêu của bảng data |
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

### FIN018-023 — Col:Số tiền

| Field | Value |
|---|---|
| ID | FIN018-023 |
| Tên | Col:Số tiền |
| Business Meaning | Cột Số tiền của bảng data |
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

### FIN018-024 — Table:data:5

| Field | Value |
|---|---|
| ID | FIN018-024 |
| Tên | Table:data:5 |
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
| Format | Version | Kỳ | Thời điểm publish | Người thực hiện | Hash | Trạng thái | Thao tác |
| Example | Version, Kỳ, Thời điểm publish |
| Business Rule | — |
| Related Items | — |

### FIN018-025 — Col:Version

| Field | Value |
|---|---|
| ID | FIN018-025 |
| Tên | Col:Version |
| Business Meaning | Cột Version của bảng data |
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

### FIN018-026 — Col:Kỳ

| Field | Value |
|---|---|
| ID | FIN018-026 |
| Tên | Col:Kỳ |
| Business Meaning | Cột Kỳ của bảng data |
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

### FIN018-027 — Col:Thời điểm publish

| Field | Value |
|---|---|
| ID | FIN018-027 |
| Tên | Col:Thời điểm publish |
| Business Meaning | Cột Thời điểm publish của bảng data |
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

### FIN018-028 — Col:Người thực hiện

| Field | Value |
|---|---|
| ID | FIN018-028 |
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

### FIN018-029 — Col:Hash

| Field | Value |
|---|---|
| ID | FIN018-029 |
| Tên | Col:Hash |
| Business Meaning | Cột Hash của bảng data |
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

### FIN018-030 — Col:Trạng thái

| Field | Value |
|---|---|
| ID | FIN018-030 |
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

### FIN018-031 — Col:Thao tác

| Field | Value |
|---|---|
| ID | FIN018-031 |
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
| Trigger | hash #MAIN-DATA-02 / sidebar |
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

### Action — button:Bộ chỉ tiêu phẳng

| Field | Value |
|---|---|
| Action Name | button:Bộ chỉ tiêu phẳng |
| Trigger | button «Bộ chỉ tiêu phẳng» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:B01 CDKT

| Field | Value |
|---|---|
| Action Name | button:B01 CDKT |
| Trigger | button «B01 CDKT» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:B02 KQHĐ

| Field | Value |
|---|---|
| Action Name | button:B02 KQHĐ |
| Trigger | button «B02 KQHĐ» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:B03 LCTT

| Field | Value |
|---|---|
| Action Name | button:B03 LCTT |
| Trigger | button «B03 LCTT» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Lịch sử version

| Field | Value |
|---|---|
| Action Name | button:Lịch sử version |
| Trigger | button «Lịch sử version» |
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

### Action — primary:Import JSON/Excel

| Field | Value |
|---|---|
| Action Name | primary:Import JSON/Excel |
| Trigger | button «Import JSON/Excel» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Xem trước

| Field | Value |
|---|---|
| Action Name | button:Xem trước |
| Trigger | button «Xem trước» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:So với kỳ trước

| Field | Value |
|---|---|
| Action Name | button:So với kỳ trước |
| Trigger | button «So với kỳ trước» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Publish nháp BCTC

| Field | Value |
|---|---|
| Action Name | button:Publish nháp BCTC |
| Trigger | button «Publish nháp BCTC» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Xem khác biệt

| Field | Value |
|---|---|
| Action Name | button:Xem khác biệt |
| Trigger | button «Xem khác biệt» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Xem khác biệt

| Field | Value |
|---|---|
| Action Name | button:Xem khác biệt |
| Trigger | button «Xem khác biệt» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Xem khác biệt

| Field | Value |
|---|---|
| Action Name | button:Xem khác biệt |
| Trigger | button «Xem khác biệt» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Xem khác biệt

| Field | Value |
|---|---|
| Action Name | button:Xem khác biệt |
| Trigger | button «Xem khác biệt» |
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

### Action — button:Xuất lỗi dòng

| Field | Value |
|---|---|
| Action Name | button:Xuất lỗi dòng |
| Trigger | button «Xuất lỗi dòng» |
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
| Screen → FIN018A/B/C/D | Open action | Read-only snapshot: periodId, position rows, question | Modal state init keys = snapshot copy | Modal refresh only | Modal edits không ghi L1 | Đóng modal = drop modal state |
| FIN018B → Screen | (Demo) không Commit | — | — | L1 không đổi | — | N/A |
| FIN018C → Screen | Đóng | — | — | L1 giữ nguyên | — | N/A |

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
5. Spec pack này độc lập với modal packs FIN018A–D (R26).

---

## Data Source

| Source | Use |
|--------|-----|
| Markup `_src/screens/MAIN-DATA-02` | Structure + demo rows |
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
OpenSim → Modal FIN018B state (independent)  
OpenSupport → Modal FIN018C state (independent)  
CloseModal → L1 unchanged (unless future Commit contract)

## Composition (Intake grammar)
H1 hỏi · ctx 1 đoạn · Vùng nạp (nhãn chức năng + CTA) · Board metrics (không 3 card bay) · banner · tabs chi tiết.

## Four sentences (L1 bắt buộc)

1. **Hỏi gì?** Bộ BCTC kỳ này đã validate đủ để publish nháp chưa?
2. **Ảnh hưởng Decision/màn nào?** Dupont / Z / dòng tiền
3. **Tham số/số SSOT đang sửa?** Bộ BCTC B01/B02/B03
4. **Việc tiếp theo?** Import → Validate → Publish nháp BCTC.
