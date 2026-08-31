# FIN008 — Business / Content Spec (Screen)

> SPA hash: `MAIN-CFO-01` · Role: `decision-drill` · **Không mô tả layout** (xem `FIN008-doc.md`)  
> Depth-5: W1:inventory-ok · W3:R5-R17-R18-checked · W4:id-scheme+FIN008 · W5:baseline-consistent

## Screen Metadata

| Field | Value |
|-------|-------|
| Screen ID | FIN008 |
| SPA Hash | MAIN-CFO-01 |
| Screen Name | ROE lệch vì biên, vòng quay hay đòn bẩy — yếu tố nào cần xử lý trước? |
| Business Purpose | Surface `decision-drill` — đọc/quyết định/nạp/cấu hình theo Role Map |
| Owner | Product BA / CFO track (demo) |
| Permission | role:viewer+ (demo open) |

---

## Item Definition

### FIN008-001 — Screen question (H1)

| Field | Value |
|---|---|
| ID | FIN008-001 |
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
| Example | ROE lệch vì biên, vòng quay hay đòn bẩy — yếu tố nào cần xử lý trước? |
| Business Rule | Một H1 / màn |
| Related Items | — |

### FIN008-002 — Period label

| Field | Value |
|---|---|
| ID | FIN008-002 |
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
| Related Items | FIN008-003 |

### FIN008-003 — Time.grain

| Field | Value |
|---|---|
| ID | FIN008-003 |
| Tên | Time.grain |
| Business Meaning | Tham số thời gian grain |
| Control Type | select |
| Data Type | enum |
| Source | data-fd-time |
| Validation | from ≤ to; grain∈{D,W,M,Q,Y} |
| Required | Yes on Apply |
| Default Value | — |
| Editable | Yes |
| ReadOnly | No |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | — |
| Example | — |
| Business Rule | R18 control grammar theo domain |
| Related Items | FIN008-time-apply |

### FIN008-004 — Time.mode

| Field | Value |
|---|---|
| ID | FIN008-004 |
| Tên | Time.mode |
| Business Meaning | Tham số thời gian mode |
| Control Type | select |
| Data Type | enum |
| Source | data-fd-time |
| Validation | from ≤ to; grain∈{D,W,M,Q,Y} |
| Required | Yes on Apply |
| Default Value | — |
| Editable | Yes |
| ReadOnly | No |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | — |
| Example | — |
| Business Rule | R18 control grammar theo domain |
| Related Items | FIN008-time-apply |

### FIN008-005 — Time.asOf

| Field | Value |
|---|---|
| ID | FIN008-005 |
| Tên | Time.asOf |
| Business Meaning | Tham số thời gian asOf |
| Control Type | date |
| Data Type | date |
| Source | data-fd-time |
| Validation | from ≤ to; grain∈{D,W,M,Q,Y} |
| Required | Yes on Apply |
| Default Value | 2026-06-30 |
| Editable | Yes |
| ReadOnly | No |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | — |
| Example | — |
| Business Rule | R18 control grammar theo domain |
| Related Items | FIN008-time-apply |

### FIN008-006 — Time.from

| Field | Value |
|---|---|
| ID | FIN008-006 |
| Tên | Time.from |
| Business Meaning | Tham số thời gian from |
| Control Type | date |
| Data Type | date |
| Source | data-fd-time |
| Validation | from ≤ to; grain∈{D,W,M,Q,Y} |
| Required | Yes on Apply |
| Default Value | 2024-07-01 |
| Editable | Yes |
| ReadOnly | No |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | — |
| Example | — |
| Business Rule | R18 control grammar theo domain |
| Related Items | FIN008-time-apply |

### FIN008-007 — Time.to

| Field | Value |
|---|---|
| ID | FIN008-007 |
| Tên | Time.to |
| Business Meaning | Tham số thời gian to |
| Control Type | date |
| Data Type | date |
| Source | data-fd-time |
| Validation | from ≤ to; grain∈{D,W,M,Q,Y} |
| Required | Yes on Apply |
| Default Value | 2026-06-30 |
| Editable | Yes |
| ReadOnly | No |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | — |
| Example | — |
| Business Rule | R18 control grammar theo domain |
| Related Items | FIN008-time-apply |

### FIN008-008 — Table:position:1

| Field | Value |
|---|---|
| ID | FIN008-008 |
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
| Related Items | FIN008-009 |

### FIN008-009 — Col:Chỉ số

| Field | Value |
|---|---|
| ID | FIN008-009 |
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

### FIN008-010 — Col:Giá trị

| Field | Value |
|---|---|
| ID | FIN008-010 |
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

### FIN008-011 — Col:Ngưỡng

| Field | Value |
|---|---|
| ID | FIN008-011 |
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

### FIN008-012 — Col:Khoảng lệch

| Field | Value |
|---|---|
| ID | FIN008-012 |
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

### FIN008-013 — Col:Trạng thái

| Field | Value |
|---|---|
| ID | FIN008-013 |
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

### FIN008-014 — Table:impact:Before After Impact

| Field | Value |
|---|---|
| ID | FIN008-014 |
| Tên | Table:impact:Before After Impact |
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
| Format | Chỉ số | Trước | Sau | Ý nghĩa |
| Example | Chỉ số, Trước, Sau |
| Business Rule | — |
| Related Items | FIN008-015 |

### FIN008-015 — Col:Chỉ số

| Field | Value |
|---|---|
| ID | FIN008-015 |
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

### FIN008-016 — Col:Trước

| Field | Value |
|---|---|
| ID | FIN008-016 |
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

### FIN008-017 — Col:Sau

| Field | Value |
|---|---|
| ID | FIN008-017 |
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

### FIN008-018 — Col:Ý nghĩa

| Field | Value |
|---|---|
| ID | FIN008-018 |
| Tên | Col:Ý nghĩa |
| Business Meaning | Cột Ý nghĩa của bảng impact |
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

### FIN008-019 — Table:data:3

| Field | Value |
|---|---|
| ID | FIN008-019 |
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
| Format | Chỉ tiêu | 24Q3 | 24Q4 | 25Q1 | 25Q2 | 25Q3 | 25Q4 | 26Q1 | 26Q2 | Δ% | YoY% | Đã chốt |
| Example | Chỉ tiêu, 24Q3, 24Q4 |
| Business Rule | — |
| Related Items | FIN008-020 |

### FIN008-020 — Col:Chỉ tiêu

| Field | Value |
|---|---|
| ID | FIN008-020 |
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

### FIN008-021 — Col:24Q3

| Field | Value |
|---|---|
| ID | FIN008-021 |
| Tên | Col:24Q3 |
| Business Meaning | Cột 24Q3 của bảng data |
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

### FIN008-022 — Col:24Q4

| Field | Value |
|---|---|
| ID | FIN008-022 |
| Tên | Col:24Q4 |
| Business Meaning | Cột 24Q4 của bảng data |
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

### FIN008-023 — Col:25Q1

| Field | Value |
|---|---|
| ID | FIN008-023 |
| Tên | Col:25Q1 |
| Business Meaning | Cột 25Q1 của bảng data |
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

### FIN008-024 — Col:25Q2

| Field | Value |
|---|---|
| ID | FIN008-024 |
| Tên | Col:25Q2 |
| Business Meaning | Cột 25Q2 của bảng data |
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

### FIN008-025 — Col:25Q3

| Field | Value |
|---|---|
| ID | FIN008-025 |
| Tên | Col:25Q3 |
| Business Meaning | Cột 25Q3 của bảng data |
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

### FIN008-026 — Col:25Q4

| Field | Value |
|---|---|
| ID | FIN008-026 |
| Tên | Col:25Q4 |
| Business Meaning | Cột 25Q4 của bảng data |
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

### FIN008-027 — Col:26Q1

| Field | Value |
|---|---|
| ID | FIN008-027 |
| Tên | Col:26Q1 |
| Business Meaning | Cột 26Q1 của bảng data |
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

### FIN008-028 — Col:26Q2

| Field | Value |
|---|---|
| ID | FIN008-028 |
| Tên | Col:26Q2 |
| Business Meaning | Cột 26Q2 của bảng data |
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

### FIN008-029 — Col:Δ%

| Field | Value |
|---|---|
| ID | FIN008-029 |
| Tên | Col:Δ% |
| Business Meaning | Cột Δ% của bảng data |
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

### FIN008-030 — Col:YoY%

| Field | Value |
|---|---|
| ID | FIN008-030 |
| Tên | Col:YoY% |
| Business Meaning | Cột YoY% của bảng data |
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

### FIN008-031 — Col:Đã chốt

| Field | Value |
|---|---|
| ID | FIN008-031 |
| Tên | Col:Đã chốt |
| Business Meaning | Cột Đã chốt của bảng data |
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

### FIN008-032 — Table:data:4

| Field | Value |
|---|---|
| ID | FIN008-032 |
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
| Format | Chỉ tiêu | 24Q3 | 24Q4 | 25Q1 | 25Q2 | 25Q3 | 25Q4 | 26Q1 | 26Q2 | 26Q3F | Δ |
| Example | Chỉ tiêu, 24Q3, 24Q4 |
| Business Rule | — |
| Related Items | FIN008-033 |

### FIN008-033 — Col:Chỉ tiêu

| Field | Value |
|---|---|
| ID | FIN008-033 |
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

### FIN008-034 — Col:24Q3

| Field | Value |
|---|---|
| ID | FIN008-034 |
| Tên | Col:24Q3 |
| Business Meaning | Cột 24Q3 của bảng data |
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

### FIN008-035 — Col:24Q4

| Field | Value |
|---|---|
| ID | FIN008-035 |
| Tên | Col:24Q4 |
| Business Meaning | Cột 24Q4 của bảng data |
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

### FIN008-036 — Col:25Q1

| Field | Value |
|---|---|
| ID | FIN008-036 |
| Tên | Col:25Q1 |
| Business Meaning | Cột 25Q1 của bảng data |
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

### FIN008-037 — Col:25Q2

| Field | Value |
|---|---|
| ID | FIN008-037 |
| Tên | Col:25Q2 |
| Business Meaning | Cột 25Q2 của bảng data |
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

### FIN008-038 — Col:25Q3

| Field | Value |
|---|---|
| ID | FIN008-038 |
| Tên | Col:25Q3 |
| Business Meaning | Cột 25Q3 của bảng data |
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

### FIN008-039 — Col:25Q4

| Field | Value |
|---|---|
| ID | FIN008-039 |
| Tên | Col:25Q4 |
| Business Meaning | Cột 25Q4 của bảng data |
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

### FIN008-040 — Col:26Q1

| Field | Value |
|---|---|
| ID | FIN008-040 |
| Tên | Col:26Q1 |
| Business Meaning | Cột 26Q1 của bảng data |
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

### FIN008-041 — Col:26Q2

| Field | Value |
|---|---|
| ID | FIN008-041 |
| Tên | Col:26Q2 |
| Business Meaning | Cột 26Q2 của bảng data |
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

### FIN008-042 — Col:26Q3F

| Field | Value |
|---|---|
| ID | FIN008-042 |
| Tên | Col:26Q3F |
| Business Meaning | Cột 26Q3F của bảng data |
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

### FIN008-043 — Col:Δ

| Field | Value |
|---|---|
| ID | FIN008-043 |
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

### FIN008-044 — Table:data:5

| Field | Value |
|---|---|
| ID | FIN008-044 |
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
| Format | Chỉ tiêu | 24Q3 | 24Q4 | 25Q1 | 25Q2 | 25Q3 | 25Q4 | 26Q1 | 26Q2 | 26Q3F | Δ |
| Example | Chỉ tiêu, 24Q3, 24Q4 |
| Business Rule | — |
| Related Items | — |

### FIN008-045 — Col:Chỉ tiêu

| Field | Value |
|---|---|
| ID | FIN008-045 |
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

### FIN008-046 — Col:24Q3

| Field | Value |
|---|---|
| ID | FIN008-046 |
| Tên | Col:24Q3 |
| Business Meaning | Cột 24Q3 của bảng data |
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

### FIN008-047 — Col:24Q4

| Field | Value |
|---|---|
| ID | FIN008-047 |
| Tên | Col:24Q4 |
| Business Meaning | Cột 24Q4 của bảng data |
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

### FIN008-048 — Col:25Q1

| Field | Value |
|---|---|
| ID | FIN008-048 |
| Tên | Col:25Q1 |
| Business Meaning | Cột 25Q1 của bảng data |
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

### FIN008-049 — Col:25Q2

| Field | Value |
|---|---|
| ID | FIN008-049 |
| Tên | Col:25Q2 |
| Business Meaning | Cột 25Q2 của bảng data |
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

### FIN008-050 — Col:25Q3

| Field | Value |
|---|---|
| ID | FIN008-050 |
| Tên | Col:25Q3 |
| Business Meaning | Cột 25Q3 của bảng data |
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

### FIN008-051 — Col:25Q4

| Field | Value |
|---|---|
| ID | FIN008-051 |
| Tên | Col:25Q4 |
| Business Meaning | Cột 25Q4 của bảng data |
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

### FIN008-052 — Col:26Q1

| Field | Value |
|---|---|
| ID | FIN008-052 |
| Tên | Col:26Q1 |
| Business Meaning | Cột 26Q1 của bảng data |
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

### FIN008-053 — Col:26Q2

| Field | Value |
|---|---|
| ID | FIN008-053 |
| Tên | Col:26Q2 |
| Business Meaning | Cột 26Q2 của bảng data |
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

### FIN008-054 — Col:26Q3F

| Field | Value |
|---|---|
| ID | FIN008-054 |
| Tên | Col:26Q3F |
| Business Meaning | Cột 26Q3F của bảng data |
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

### FIN008-055 — Col:Δ

| Field | Value |
|---|---|
| ID | FIN008-055 |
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


---

## Business Actions

### Action — NavigateIn

| Field | Value |
|---|---|
| Action Name | NavigateIn |
| Trigger | hash #MAIN-CFO-01 / sidebar |
| Input | screen id |
| Business Logic | Activate screen-section; declutter; refresh ProductModals |
| Validation | — |
| Output | L1 rendered |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — TimeApply

| Field | Value |
|---|---|
| Action Name | TimeApply |
| Trigger | button data-fd-time-apply |
| Input | grain, mode, asOf, from, to, preset |
| Business Logic | FdTimeContext.set → refreshScreenDataAfterApply → ProductModals.refresh |
| Validation | from≤to |
| Output | Position/series/chart repaint |
| Error | ERR_TIME_RANGE |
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

### Action — time-preset:4 quý

| Field | Value |
|---|---|
| Action Name | time-preset:4 quý |
| Trigger | button «4 quý» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — time-preset:8 quý

| Field | Value |
|---|---|
| Action Name | time-preset:8 quý |
| Trigger | button «8 quý» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — time-apply:Áp dụng

| Field | Value |
|---|---|
| Action Name | time-apply:Áp dụng |
| Trigger | button «Áp dụng» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Dupont ROE

| Field | Value |
|---|---|
| Action Name | button:Dupont ROE |
| Trigger | button «Dupont ROE» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:ROIC / Kinh tế

| Field | Value |
|---|---|
| Action Name | button:ROIC / Kinh tế |
| Trigger | button «ROIC / Kinh tế» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:EVA — Kinh tế giá trị gia tăng

| Field | Value |
|---|---|
| Action Name | button:EVA — Kinh tế giá trị gia tăng |
| Trigger | button «EVA — Kinh tế giá trị gia tăng» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:+ Mở rộng 5 nhân tố (Extended DuPont)

| Field | Value |
|---|---|
| Action Name | button:+ Mở rộng 5 nhân tố (Extended DuPont) |
| Trigger | button «+ Mở rộng 5 nhân tố (Extended DuPont)» |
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

### Action — button:? Giải thích ROE

| Field | Value |
|---|---|
| Action Name | button:? Giải thích ROE |
| Trigger | button «? Giải thích ROE» |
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

Time.from / Time.to / Time.grain
↓
TimeApply
↓
Position table refresh
↓
Series tables refresh
↓
Charts resize/repaint
↓
Time status text update

- Source: time fields
- Target: grids/charts/status
- Rule: domain grain + range filter
- Timing: on Apply click (not on every keystroke)
- Condition: valid range

(L1) Open Sim
↓
Copy read-only snapshot Position → Modal FIN008B state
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
| Screen → FIN008A/B/C/D | Open action | Read-only snapshot: periodId, position rows, question | Modal state init keys = snapshot copy | Modal refresh only | Modal edits không ghi L1 | Đóng modal = drop modal state |
| FIN008B → Screen | (Demo) không Commit | — | — | L1 không đổi | — | N/A |
| FIN008C → Screen | Đóng | — | — | L1 giữ nguyên | — | N/A |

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

1. Role `decision-drill` quyết định chrome (không gắn Decision giả lên Setting).  
2. L1 không hash-jump (R5).  
3. Evidence/sim không nằm active L1 khi đã park (R17).  
4. Neo CT chỉ attribute / Explain — không jargon L1 (R16).  
5. Spec pack này độc lập với modal packs FIN008A–D (R26).

---

## Data Source

| Source | Use |
|--------|-----|
| Markup `_src/screens/MAIN-CFO-01` | Structure + demo rows |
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
OpenSim → Modal FIN008B state (independent)  
OpenSupport → Modal FIN008C state (independent)  
CloseModal → L1 unchanged (unless future Commit contract)
