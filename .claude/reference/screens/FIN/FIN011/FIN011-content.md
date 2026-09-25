# FIN011 — Business / Content Spec (Screen)

> SPA hash: `MAIN-CFO-04` · Role: `rehearsal` · **Không mô tả layout** (xem `FIN011-doc.md`)  
> Depth-5: W1:inventory-ok · W3:R5-R17-R18-checked · W4:id-scheme+FIN011 · W5:baseline-consistent

## Screen Metadata

| Field | Value |
|-------|-------|
| Screen ID | FIN011 |
| SPA Hash | MAIN-CFO-04 |
| Screen Name | Nếu siết thu / giãn trả / đổi tỷ lệ nợ — tiền và rủi ro đổi thế nào? |
| Business Purpose | Surface `rehearsal` — đọc/quyết định/nạp/cấu hình theo Role Map |
| Owner | Product BA / CFO track (demo) |
| Permission | role:viewer+ (demo open) |

---

## Item Definition

### FIN011-001 — Screen question (H1)

| Field | Value |
|---|---|
| ID | FIN011-001 |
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
| Example | Nếu siết thu / giãn trả / đổi tỷ lệ nợ — tiền và rủi ro đổi thế nào? |
| Business Rule | Một H1 / màn |
| Related Items | — |

### FIN011-002 — Period label

| Field | Value |
|---|---|
| ID | FIN011-002 |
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
| Related Items | FIN011-003 |

### FIN011-003 — Table:position:1

| Field | Value |
|---|---|
| ID | FIN011-003 |
| Tên | Table:position:1 |
| Business Meaning | Bảng vị thế đo được |
| Control Type | grid |
| Data Type | table |
| Source | computed+demo |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | Chỉ số | Giá trị | Ngưỡng | Khoảng lệch | Trạng thái |
| Example | Chỉ số, Giá trị, Ngưỡng |
| Business Rule | 5 cột Position contract |
| Related Items | FIN011-004 |

### FIN011-004 — Col:Chỉ số

| Field | Value |
|---|---|
| ID | FIN011-004 |
| Tên | Col:Chỉ số |
| Business Meaning | Cột Chỉ số của bảng position |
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

### FIN011-005 — Col:Giá trị

| Field | Value |
|---|---|
| ID | FIN011-005 |
| Tên | Col:Giá trị |
| Business Meaning | Cột Giá trị của bảng position |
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

### FIN011-006 — Col:Ngưỡng

| Field | Value |
|---|---|
| ID | FIN011-006 |
| Tên | Col:Ngưỡng |
| Business Meaning | Cột Ngưỡng của bảng position |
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

### FIN011-007 — Col:Khoảng lệch

| Field | Value |
|---|---|
| ID | FIN011-007 |
| Tên | Col:Khoảng lệch |
| Business Meaning | Cột Khoảng lệch của bảng position |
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

### FIN011-008 — Col:Trạng thái

| Field | Value |
|---|---|
| ID | FIN011-008 |
| Tên | Col:Trạng thái |
| Business Meaning | Cột Trạng thái của bảng position |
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

### FIN011-009 — Table:impact:Impact CFO-04

| Field | Value |
|---|---|
| ID | FIN011-009 |
| Tên | Table:impact:Impact CFO-04 |
| Business Meaning | Trước/Sau/Δ mô phỏng |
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
| Format | Chỉ số | Trước | Sau | Thay đổi |
| Example | Chỉ số, Trước, Sau |
| Business Rule | — |
| Related Items | FIN011-010 |

### FIN011-010 — Col:Chỉ số

| Field | Value |
|---|---|
| ID | FIN011-010 |
| Tên | Col:Chỉ số |
| Business Meaning | Cột Chỉ số của bảng impact |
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

### FIN011-011 — Col:Trước

| Field | Value |
|---|---|
| ID | FIN011-011 |
| Tên | Col:Trước |
| Business Meaning | Cột Trước của bảng impact |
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

### FIN011-012 — Col:Sau

| Field | Value |
|---|---|
| ID | FIN011-012 |
| Tên | Col:Sau |
| Business Meaning | Cột Sau của bảng impact |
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

### FIN011-013 — Col:Thay đổi

| Field | Value |
|---|---|
| ID | FIN011-013 |
| Tên | Col:Thay đổi |
| Business Meaning | Cột Thay đổi của bảng impact |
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

### FIN011-014 — Table:data:3

| Field | Value |
|---|---|
| ID | FIN011-014 |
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
| Format | Biến số | −10% | Cơ sở | +10% |
| Example | Biến số, −10%, Cơ sở |
| Business Rule | — |
| Related Items | FIN011-015 |

### FIN011-015 — Col:Biến số

| Field | Value |
|---|---|
| ID | FIN011-015 |
| Tên | Col:Biến số |
| Business Meaning | Cột Biến số của bảng data |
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

### FIN011-016 — Col:−10%

| Field | Value |
|---|---|
| ID | FIN011-016 |
| Tên | Col:−10% |
| Business Meaning | Cột −10% của bảng data |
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

### FIN011-017 — Col:Cơ sở

| Field | Value |
|---|---|
| ID | FIN011-017 |
| Tên | Col:Cơ sở |
| Business Meaning | Cột Cơ sở của bảng data |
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

### FIN011-018 — Col:+10%

| Field | Value |
|---|---|
| ID | FIN011-018 |
| Tên | Col:+10% |
| Business Meaning | Cột +10% của bảng data |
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

### FIN011-019 — Table:data:4

| Field | Value |
|---|---|
| ID | FIN011-019 |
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
| Format |  | Tên kế hoạch | ROE mô phỏng | WACC mô phỏng | FCFE kỳ | Ngày lưu |
| Example | , Tên kế hoạch, ROE mô phỏng |
| Business Rule | — |
| Related Items | FIN011-020 |

### FIN011-020 — Col:

| Field | Value |
|---|---|
| ID | FIN011-020 |
| Tên | Col: |
| Business Meaning | Cột  của bảng data |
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

### FIN011-021 — Col:Tên kế hoạch

| Field | Value |
|---|---|
| ID | FIN011-021 |
| Tên | Col:Tên kế hoạch |
| Business Meaning | Cột Tên kế hoạch của bảng data |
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

### FIN011-022 — Col:ROE mô phỏng

| Field | Value |
|---|---|
| ID | FIN011-022 |
| Tên | Col:ROE mô phỏng |
| Business Meaning | Cột ROE mô phỏng của bảng data |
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

### FIN011-023 — Col:WACC mô phỏng

| Field | Value |
|---|---|
| ID | FIN011-023 |
| Tên | Col:WACC mô phỏng |
| Business Meaning | Cột WACC mô phỏng của bảng data |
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

### FIN011-024 — Col:FCFE kỳ

| Field | Value |
|---|---|
| ID | FIN011-024 |
| Tên | Col:FCFE kỳ |
| Business Meaning | Cột FCFE kỳ của bảng data |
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

### FIN011-025 — Col:Ngày lưu

| Field | Value |
|---|---|
| ID | FIN011-025 |
| Tên | Col:Ngày lưu |
| Business Meaning | Cột Ngày lưu của bảng data |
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

### FIN011-026 — Table:data:5

| Field | Value |
|---|---|
| ID | FIN011-026 |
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
| Format | Chỉ tiêu | — | — |
| Example | Chỉ tiêu, —, — |
| Business Rule | — |
| Related Items | FIN011-027 |

### FIN011-027 — Col:Chỉ tiêu

| Field | Value |
|---|---|
| ID | FIN011-027 |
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

### FIN011-028 — Col:—

| Field | Value |
|---|---|
| ID | FIN011-028 |
| Tên | Col:— |
| Business Meaning | Cột — của bảng data |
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

### FIN011-029 — Col:—

| Field | Value |
|---|---|
| ID | FIN011-029 |
| Tên | Col:— |
| Business Meaning | Cột — của bảng data |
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

### FIN011-030 — Table:data:6

| Field | Value |
|---|---|
| ID | FIN011-030 |
| Tên | Table:data:6 |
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
| Format | Chỉ tiêu | Cơ sở | Kịch bản | Δ |
| Example | Chỉ tiêu, Cơ sở, Kịch bản |
| Business Rule | — |
| Related Items | FIN011-031 |

### FIN011-031 — Col:Chỉ tiêu

| Field | Value |
|---|---|
| ID | FIN011-031 |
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

### FIN011-032 — Col:Cơ sở

| Field | Value |
|---|---|
| ID | FIN011-032 |
| Tên | Col:Cơ sở |
| Business Meaning | Cột Cơ sở của bảng data |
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

### FIN011-033 — Col:Kịch bản

| Field | Value |
|---|---|
| ID | FIN011-033 |
| Tên | Col:Kịch bản |
| Business Meaning | Cột Kịch bản của bảng data |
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

### FIN011-034 — Col:Δ

| Field | Value |
|---|---|
| ID | FIN011-034 |
| Tên | Col:Δ |
| Business Meaning | Cột Δ của bảng data |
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

### FIN011-035 — Table:data:7

| Field | Value |
|---|---|
| ID | FIN011-035 |
| Tên | Table:data:7 |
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
| Format | Chỉ tiêu | Thuê | Mua |
| Example | Chỉ tiêu, Thuê, Mua |
| Business Rule | — |
| Related Items | — |

### FIN011-036 — Col:Chỉ tiêu

| Field | Value |
|---|---|
| ID | FIN011-036 |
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

### FIN011-037 — Col:Thuê

| Field | Value |
|---|---|
| ID | FIN011-037 |
| Tên | Col:Thuê |
| Business Meaning | Cột Thuê của bảng data |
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

### FIN011-038 — Col:Mua

| Field | Value |
|---|---|
| ID | FIN011-038 |
| Tên | Col:Mua |
| Business Meaning | Cột Mua của bảng data |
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

### FIN011-039 — cfo04-slider-dso

| Field | Value |
|---|---|
| ID | FIN011-039 |
| Tên | cfo04-slider-dso |
| Business Meaning | Tham số giả định (slider) |
| Control Type | slider |
| Data Type | number |
| Source | user input (modal/sim scope) |
| Validation | min≤value≤max |
| Required | No |
| Default Value | 45 |
| Editable | Yes |
| ReadOnly | No |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | — |
| Example | — |
| Business Rule | Chỉ ảnh hưởng state modal Sim — không ghi đè L1 cho đến Apply/Commit nếu có |
| Related Items | FIN011B items |

### FIN011-040 — cfo04-slider-dpo

| Field | Value |
|---|---|
| ID | FIN011-040 |
| Tên | cfo04-slider-dpo |
| Business Meaning | Tham số giả định (slider) |
| Control Type | slider |
| Data Type | number |
| Source | user input (modal/sim scope) |
| Validation | min≤value≤max |
| Required | No |
| Default Value | 30 |
| Editable | Yes |
| ReadOnly | No |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | — |
| Example | — |
| Business Rule | Chỉ ảnh hưởng state modal Sim — không ghi đè L1 cho đến Apply/Commit nếu có |
| Related Items | FIN011B items |

### FIN011-041 — cfo04-slider-debt

| Field | Value |
|---|---|
| ID | FIN011-041 |
| Tên | cfo04-slider-debt |
| Business Meaning | Tham số giả định (slider) |
| Control Type | slider |
| Data Type | number |
| Source | user input (modal/sim scope) |
| Validation | min≤value≤max |
| Required | No |
| Default Value | 60 |
| Editable | Yes |
| ReadOnly | No |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | — |
| Example | — |
| Business Rule | Chỉ ảnh hưởng state modal Sim — không ghi đè L1 cho đến Apply/Commit nếu có |
| Related Items | FIN011B items |

### FIN011-042 — cfo04-slider-ebit

| Field | Value |
|---|---|
| ID | FIN011-042 |
| Tên | cfo04-slider-ebit |
| Business Meaning | Tham số giả định (slider) |
| Control Type | slider |
| Data Type | number |
| Source | user input (modal/sim scope) |
| Validation | min≤value≤max |
| Required | No |
| Default Value | -15 |
| Editable | Yes |
| ReadOnly | No |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | — |
| Example | — |
| Business Rule | Chỉ ảnh hưởng state modal Sim — không ghi đè L1 cho đến Apply/Commit nếu có |
| Related Items | FIN011B items |

### FIN011-043 — cfo04-slider-lease-years

| Field | Value |
|---|---|
| ID | FIN011-043 |
| Tên | cfo04-slider-lease-years |
| Business Meaning | Tham số giả định (slider) |
| Control Type | slider |
| Data Type | number |
| Source | user input (modal/sim scope) |
| Validation | min≤value≤max |
| Required | No |
| Default Value | 5 |
| Editable | Yes |
| ReadOnly | No |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | — |
| Example | — |
| Business Rule | Chỉ ảnh hưởng state modal Sim — không ghi đè L1 cho đến Apply/Commit nếu có |
| Related Items | FIN011B items |

### FIN011-044 — cfo04-slider-lease-rate

| Field | Value |
|---|---|
| ID | FIN011-044 |
| Tên | cfo04-slider-lease-rate |
| Business Meaning | Tham số giả định (slider) |
| Control Type | slider |
| Data Type | number |
| Source | user input (modal/sim scope) |
| Validation | min≤value≤max |
| Required | No |
| Default Value | 8 |
| Editable | Yes |
| ReadOnly | No |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | — |
| Example | — |
| Business Rule | Chỉ ảnh hưởng state modal Sim — không ghi đè L1 cho đến Apply/Commit nếu có |
| Related Items | FIN011B items |

### FIN011-045 — cfo04-slider-rev

| Field | Value |
|---|---|
| ID | FIN011-045 |
| Tên | cfo04-slider-rev |
| Business Meaning | Tham số giả định (slider) |
| Control Type | slider |
| Data Type | number |
| Source | user input (modal/sim scope) |
| Validation | min≤value≤max |
| Required | No |
| Default Value | 0 |
| Editable | Yes |
| ReadOnly | No |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | — |
| Example | — |
| Business Rule | Chỉ ảnh hưởng state modal Sim — không ghi đè L1 cho đến Apply/Commit nếu có |
| Related Items | FIN011B items |


---

## Business Actions

### Action — NavigateIn

| Field | Value |
|---|---|
| Action Name | NavigateIn |
| Trigger | hash #MAIN-CFO-04 / sidebar |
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

### Action — open-sim:Thử giả định DSO/DPO/nợ

| Field | Value |
|---|---|
| Action Name | open-sim:Thử giả định DSO/DPO/nợ |
| Trigger | button «Thử giả định DSO/DPO/nợ» |
| Input | current screen context (read-only snapshot) |
| Business Logic | Open modal FIN011B with sim draft state independent |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — result:Kết quả

| Field | Value |
|---|---|
| Action Name | result:Kết quả |
| Trigger | button «Kết quả» |
| Input | current screen context (read-only snapshot) |
| Business Logic | Open modal FIN011A |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — guide:Hướng dẫn

| Field | Value |
|---|---|
| Action Name | guide:Hướng dẫn |
| Trigger | button «Hướng dẫn» |
| Input | current screen context (read-only snapshot) |
| Business Logic | Open modal FIN011D |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Vốn lưu động &amp; rủi ro

| Field | Value |
|---|---|
| Action Name | button:Vốn lưu động &amp; rủi ro |
| Trigger | button «Vốn lưu động &amp; rủi ro» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Cơ cấu vốn khi stress

| Field | Value |
|---|---|
| Action Name | button:Cơ cấu vốn khi stress |
| Trigger | button «Cơ cấu vốn khi stress» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Thuê hay mua?

| Field | Value |
|---|---|
| Action Name | button:Thuê hay mua? |
| Trigger | button «Thuê hay mua?» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Đòn bẩy &amp; hòa vốn

| Field | Value |
|---|---|
| Action Name | button:Đòn bẩy &amp; hòa vốn |
| Trigger | button «Đòn bẩy &amp; hòa vốn» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — modal:Xem hướng khác

| Field | Value |
|---|---|
| Action Name | modal:Xem hướng khác |
| Trigger | button «Xem hướng khác» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — primary:Chạy mô phỏng

| Field | Value |
|---|---|
| Action Name | primary:Chạy mô phỏng |
| Trigger | button «Chạy mô phỏng» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Lưu thành kế hoạch

| Field | Value |
|---|---|
| Action Name | button:Lưu thành kế hoạch |
| Trigger | button «Lưu thành kế hoạch» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:So sánh kịch bản

| Field | Value |
|---|---|
| Action Name | button:So sánh kịch bản |
| Trigger | button «So sánh kịch bản» |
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

(L1) Open Sim
↓
Copy read-only snapshot Position → Modal FIN011B state
↓
Slider change (modal-only)
↓
Impact table + sim KPIs + chart (modal-only)
↓
Close without Commit → discard modal state; L1 unchanged

- Source: slider (modal)
- Target: impact/KPI/chart (modal)
- Rule: demo formula per screen js
- Timing: input event
- Condition: modal open

### Modal handoff (không “đồng bộ”)

| Direction | Trigger | Data | Mapping | Refresh | Conflict | Rollback |
|-----------|---------|------|---------|---------|----------|----------|
| Screen → FIN011A/B/C/D | Open action | Read-only snapshot: periodId, position rows, question | Modal state init keys = snapshot copy | Modal refresh only | Modal edits không ghi L1 | Đóng modal = drop modal state |
| FIN011B → Screen | (Demo) không Commit | — | — | L1 không đổi | — | N/A |
| FIN011C → Screen | Đóng | — | — | L1 giữ nguyên | — | N/A |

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

1. Role `rehearsal` quyết định chrome (không gắn Decision giả lên Setting).  
2. L1 không hash-jump (R5).  
3. Evidence/sim không nằm active L1 khi đã park (R17).  
4. Neo CT chỉ attribute / Explain — không jargon L1 (R16).  
5. Spec pack này độc lập với modal packs FIN011A–D (R26).

---

## Data Source

| Source | Use |
|--------|-----|
| Markup `_src/screens/MAIN-CFO-04` | Structure + demo rows |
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
OpenSim → Modal FIN011B state (independent)  
OpenSupport → Modal FIN011C state (independent)  
CloseModal → L1 unchanged (unless future Commit contract)
