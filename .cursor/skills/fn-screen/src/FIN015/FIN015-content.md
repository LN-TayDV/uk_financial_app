# FIN015 — Business / Content Spec (Screen)

> SPA hash: `MAIN-CFO-08` · Role: `decision` · **Không mô tả layout** (xem `FIN015-doc.md`)  
> Depth-5: W1:inventory-ok · W2:decision-position-focus · W3:R5-R17-R18-checked · W4:id-scheme+FIN015 · W5:baseline-consistent

## Screen Metadata

| Field | Value |
|-------|-------|
| Screen ID | FIN015 |
| SPA Hash | MAIN-CFO-08 |
| Screen Name | Kế hoạch tăng trưởng có tạo nhu cầu vốn ngoài vượt khả năng chịu đựng không? |
| Business Purpose | Surface `decision` — đọc/quyết định/nạp/cấu hình theo Role Map |
| Owner | Product BA / CFO track (demo) |
| Permission | role:viewer+ (demo open) |

---

## Item Definition

### FIN015-001 — Screen question (H1)

| Field | Value |
|---|---|
| ID | FIN015-001 |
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
| Example | Kế hoạch tăng trưởng có tạo nhu cầu vốn ngoài vượt khả năng chịu đựng không? |
| Business Rule | Một H1 / màn |
| Related Items | — |

### FIN015-002 — Period label

| Field | Value |
|---|---|
| ID | FIN015-002 |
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
| Related Items | FIN015-003 |

### FIN015-003 — Time.grain

| Field | Value |
|---|---|
| ID | FIN015-003 |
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
| Related Items | FIN015-time-apply |

### FIN015-004 — Time.mode

| Field | Value |
|---|---|
| ID | FIN015-004 |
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
| Related Items | FIN015-time-apply |

### FIN015-005 — Time.asOf

| Field | Value |
|---|---|
| ID | FIN015-005 |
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
| Related Items | FIN015-time-apply |

### FIN015-006 — Time.from

| Field | Value |
|---|---|
| ID | FIN015-006 |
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
| Related Items | FIN015-time-apply |

### FIN015-007 — Time.to

| Field | Value |
|---|---|
| ID | FIN015-007 |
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
| Related Items | FIN015-time-apply |

### FIN015-008 — Table:position:1

| Field | Value |
|---|---|
| ID | FIN015-008 |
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
| Related Items | FIN015-009 |

### FIN015-009 — Col:Chỉ số

| Field | Value |
|---|---|
| ID | FIN015-009 |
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

### FIN015-010 — Col:Giá trị

| Field | Value |
|---|---|
| ID | FIN015-010 |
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

### FIN015-011 — Col:Ngưỡng

| Field | Value |
|---|---|
| ID | FIN015-011 |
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

### FIN015-012 — Col:Khoảng lệch

| Field | Value |
|---|---|
| ID | FIN015-012 |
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

### FIN015-013 — Col:Trạng thái

| Field | Value |
|---|---|
| ID | FIN015-013 |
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

### FIN015-014 — Table:impact:Before After Impact

| Field | Value |
|---|---|
| ID | FIN015-014 |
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
| Related Items | FIN015-015 |

### FIN015-015 — Col:Chỉ số

| Field | Value |
|---|---|
| ID | FIN015-015 |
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

### FIN015-016 — Col:Trước

| Field | Value |
|---|---|
| ID | FIN015-016 |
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

### FIN015-017 — Col:Sau

| Field | Value |
|---|---|
| ID | FIN015-017 |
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

### FIN015-018 — Col:Ý nghĩa

| Field | Value |
|---|---|
| ID | FIN015-018 |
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

### FIN015-019 — Table:data:3

| Field | Value |
|---|---|
| ID | FIN015-019 |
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
| Format | Tham số | Giá trị | Nguồn |
| Example | Tham số, Giá trị, Nguồn |
| Business Rule | — |
| Related Items | FIN015-020 |

### FIN015-020 — Col:Tham số

| Field | Value |
|---|---|
| ID | FIN015-020 |
| Tên | Col:Tham số |
| Business Meaning | Cột Tham số của bảng data |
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

### FIN015-021 — Col:Giá trị

| Field | Value |
|---|---|
| ID | FIN015-021 |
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

### FIN015-022 — Col:Nguồn

| Field | Value |
|---|---|
| ID | FIN015-022 |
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

### FIN015-023 — Table:data:4

| Field | Value |
|---|---|
| ID | FIN015-023 |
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
| Format | Tăng trưởng DT | EFN | Diễn giải |
| Example | Tăng trưởng DT, EFN, Diễn giải |
| Business Rule | — |
| Related Items | FIN015-024 |

### FIN015-024 — Col:Tăng trưởng DT

| Field | Value |
|---|---|
| ID | FIN015-024 |
| Tên | Col:Tăng trưởng DT |
| Business Meaning | Cột Tăng trưởng DT của bảng data |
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

### FIN015-025 — Col:EFN

| Field | Value |
|---|---|
| ID | FIN015-025 |
| Tên | Col:EFN |
| Business Meaning | Cột EFN của bảng data |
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

### FIN015-026 — Col:Diễn giải

| Field | Value |
|---|---|
| ID | FIN015-026 |
| Tên | Col:Diễn giải |
| Business Meaning | Cột Diễn giải của bảng data |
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

### FIN015-027 — Table:data:5

| Field | Value |
|---|---|
| ID | FIN015-027 |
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
| Format | Kỳ | 24Q3 | 24Q4 | 25Q1 | 25Q2 | 25Q3 | 25Q4 | 26Q1 | 26Q2 | 26Q3F |
| Example | Kỳ, 24Q3, 24Q4 |
| Business Rule | — |
| Related Items | FIN015-028 |

### FIN015-028 — Col:Kỳ

| Field | Value |
|---|---|
| ID | FIN015-028 |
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

### FIN015-029 — Col:24Q3

| Field | Value |
|---|---|
| ID | FIN015-029 |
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

### FIN015-030 — Col:24Q4

| Field | Value |
|---|---|
| ID | FIN015-030 |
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

### FIN015-031 — Col:25Q1

| Field | Value |
|---|---|
| ID | FIN015-031 |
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

### FIN015-032 — Col:25Q2

| Field | Value |
|---|---|
| ID | FIN015-032 |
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

### FIN015-033 — Col:25Q3

| Field | Value |
|---|---|
| ID | FIN015-033 |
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

### FIN015-034 — Col:25Q4

| Field | Value |
|---|---|
| ID | FIN015-034 |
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

### FIN015-035 — Col:26Q1

| Field | Value |
|---|---|
| ID | FIN015-035 |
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

### FIN015-036 — Col:26Q2

| Field | Value |
|---|---|
| ID | FIN015-036 |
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

### FIN015-037 — Col:26Q3F

| Field | Value |
|---|---|
| ID | FIN015-037 |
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

### FIN015-038 — Table:data:6

| Field | Value |
|---|---|
| ID | FIN015-038 |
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
| Format | Chỉ tiêu | 24Q3 | 24Q4 | 25Q1 | 25Q2 | 25Q3 | 25Q4 | 26Q1 | 26Q2 | Dự kiến 26Q3 |
| Example | Chỉ tiêu, 24Q3, 24Q4 |
| Business Rule | — |
| Related Items | — |

### FIN015-039 — Col:Chỉ tiêu

| Field | Value |
|---|---|
| ID | FIN015-039 |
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

### FIN015-040 — Col:24Q3

| Field | Value |
|---|---|
| ID | FIN015-040 |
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

### FIN015-041 — Col:24Q4

| Field | Value |
|---|---|
| ID | FIN015-041 |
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

### FIN015-042 — Col:25Q1

| Field | Value |
|---|---|
| ID | FIN015-042 |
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

### FIN015-043 — Col:25Q2

| Field | Value |
|---|---|
| ID | FIN015-043 |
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

### FIN015-044 — Col:25Q3

| Field | Value |
|---|---|
| ID | FIN015-044 |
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

### FIN015-045 — Col:25Q4

| Field | Value |
|---|---|
| ID | FIN015-045 |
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

### FIN015-046 — Col:26Q1

| Field | Value |
|---|---|
| ID | FIN015-046 |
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

### FIN015-047 — Col:26Q2

| Field | Value |
|---|---|
| ID | FIN015-047 |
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

### FIN015-048 — Col:Dự kiến 26Q3

| Field | Value |
|---|---|
| ID | FIN015-048 |
| Tên | Col:Dự kiến 26Q3 |
| Business Meaning | Cột Dự kiến 26Q3 của bảng data |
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
| Trigger | hash #MAIN-CFO-08 / sidebar |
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

### Action — button:EFN &amp; Pro forma

| Field | Value |
|---|---|
| Action Name | button:EFN &amp; Pro forma |
| Trigger | button «EFN &amp; Pro forma» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Dự phóng ROE/Dupont

| Field | Value |
|---|---|
| Action Name | button:Dự phóng ROE/Dupont |
| Trigger | button «Dự phóng ROE/Dupont» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:MAIN-CFO-05

| Field | Value |
|---|---|
| Action Name | button:MAIN-CFO-05 |
| Trigger | a «MAIN-CFO-05» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:→ Kiểm tra hạn mức tín dụng khả dụng (MA

| Field | Value |
|---|---|
| Action Name | button:→ Kiểm tra hạn mức tín dụng khả dụng (MA |
| Trigger | a «→ Kiểm tra hạn mức tín dụng khả dụng (MAIN-CFO-05)» |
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

### Action — button:Giải thích nhu cầu vốn ngoài

| Field | Value |
|---|---|
| Action Name | button:Giải thích nhu cầu vốn ngoài |
| Trigger | button «Giải thích nhu cầu vốn ngoài» |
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

### Action — button:? Giải thích ROE dự kiến

| Field | Value |
|---|---|
| Action Name | button:? Giải thích ROE dự kiến |
| Trigger | button «? Giải thích ROE dự kiến» |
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
Copy read-only snapshot Position → Modal FIN015B state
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
| Screen → FIN015A/B/C/D | Open action | Read-only snapshot: periodId, position rows, question | Modal state init keys = snapshot copy | Modal refresh only | Modal edits không ghi L1 | Đóng modal = drop modal state |
| FIN015B → Screen | (Demo) không Commit | — | — | L1 không đổi | — | N/A |
| FIN015C → Screen | Đóng | — | — | L1 giữ nguyên | — | N/A |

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

1. Role `decision` quyết định chrome (không gắn Decision giả lên Setting).  
2. L1 không hash-jump (R5).  
3. Evidence/sim không nằm active L1 khi đã park (R17).  
4. Neo CT chỉ attribute / Explain — không jargon L1 (R16).  
5. Spec pack này độc lập với modal packs FIN015A–D (R26).

---

## Data Source

| Source | Use |
|--------|-----|
| Markup `_src/screens/MAIN-CFO-08` | Structure + demo rows |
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
OpenSim → Modal FIN015B state (independent)  
OpenSupport → Modal FIN015C state (independent)  
CloseModal → L1 unchanged (unless future Commit contract)
