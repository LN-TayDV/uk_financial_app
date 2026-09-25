# FIN007 — Business / Content Spec (Screen)

> SPA hash: `MAIN-APAR-02` · Role: `decision` · **Không mô tả layout** (xem `FIN007-doc.md`)  
> Depth-5: W1:inventory-ok · W2:decision-position-focus · W3:R5-R17-R18-checked · W4:id-scheme+FIN007 · W5:baseline-consistent

## Screen Metadata

| Field | Value |
|-------|-------|
| Screen ID | FIN007 |
| SPA Hash | MAIN-APAR-02 |
| Screen Name | Lịch phải trả có làm dồn áp lực tiền trong các tuần gần không? |
| Business Purpose | Surface `decision` — đọc/quyết định/nạp/cấu hình theo Role Map |
| Owner | Product BA / CFO track (demo) |
| Permission | role:viewer+ (demo open) |
| L1 when active | H1 + Vùng1 + timebar + Position/Focus (2026-07-26: hết trắng defer-only khi serve SSOT) |

---

## Item Definition

### FIN007-001 — Screen question (H1)

| Field | Value |
|---|---|
| ID | FIN007-001 |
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
| Example | Lịch phải trả có làm dồn áp lực tiền trong các tuần gần không? |
| Business Rule | Một H1 / màn |
| Related Items | — |

### FIN007-002 — Period label

| Field | Value |
|---|---|
| ID | FIN007-002 |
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
| Related Items | FIN007-003 |

### FIN007-003 — Time.grain

| Field | Value |
|---|---|
| ID | FIN007-003 |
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
| Related Items | FIN007-time-apply |

### FIN007-004 — Time.mode

| Field | Value |
|---|---|
| ID | FIN007-004 |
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
| Related Items | FIN007-time-apply |

### FIN007-005 — Time.asOf

| Field | Value |
|---|---|
| ID | FIN007-005 |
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
| Related Items | FIN007-time-apply |

### FIN007-006 — Time.from

| Field | Value |
|---|---|
| ID | FIN007-006 |
| Tên | Time.from |
| Business Meaning | Tham số thời gian from |
| Control Type | date |
| Data Type | date |
| Source | data-fd-time |
| Validation | from ≤ to; grain∈{D,W,M,Q,Y} |
| Required | Yes on Apply |
| Default Value | 2024-07 |
| Editable | Yes |
| ReadOnly | No |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | — |
| Example | — |
| Business Rule | R18 control grammar theo domain |
| Related Items | FIN007-time-apply |

### FIN007-007 — Time.to

| Field | Value |
|---|---|
| ID | FIN007-007 |
| Tên | Time.to |
| Business Meaning | Tham số thời gian to |
| Control Type | date |
| Data Type | date |
| Source | data-fd-time |
| Validation | from ≤ to; grain∈{D,W,M,Q,Y} |
| Required | Yes on Apply |
| Default Value | 2026-06 |
| Editable | Yes |
| ReadOnly | No |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | — |
| Example | — |
| Business Rule | R18 control grammar theo domain |
| Related Items | FIN007-time-apply |

### FIN007-008 — Table:position:1

| Field | Value |
|---|---|
| ID | FIN007-008 |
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
| Business Rule | 5 cột Position contract · gồm dòng bunching `data-fd-ap=bunch` |
| Related Items | FIN007-009 · FIN007-050 |

### FIN007-050 — Metric: AP payment bunching (28d)

| Field | Value |
|---|---|
| ID | FIN007-050 |
| Tên | Dồn chi tuần đỉnh / cửa sổ 28 ngày |
| Business Meaning | Tỷ trọng AP đến hạn của tuần đỉnh trong tổng AP đến hạn 28 ngày — đo payment bunching |
| Control Type | metric-row |
| Data Type | percent |
| Source | computed+demo (`data-fd-ap=bunch`) |
| Validation | alert khi > ngưỡng chính sách (demo ≤35%) |
| Required | Yes (Position) |
| Default Value | — |
| Editable | No |
| ReadOnly | Yes |
| Visible Condition | Always on Position |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | peak_week_AP / AP_due_28d |
| Format | % · ngưỡng ≤35% |
| Example | 45% vs ≤35% · đỉnh 1,45 tỷ |
| Business Rule | M3 đo bunching · M4 cảnh báo vượt ngưỡng; Focus: khớp due_7d với tiền CF trước khi kéo sớm |
| Related Items | FIN007-008 · #19 DPO · #97 CCC · SET-APAR-01 · MAIN-CF-01 |

### FIN007-009 — Col:Chỉ số

| Field | Value |
|---|---|
| ID | FIN007-009 |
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

### FIN007-010 — Col:Giá trị

| Field | Value |
|---|---|
| ID | FIN007-010 |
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

### FIN007-011 — Col:Ngưỡng

| Field | Value |
|---|---|
| ID | FIN007-011 |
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

### FIN007-012 — Col:Khoảng lệch

| Field | Value |
|---|---|
| ID | FIN007-012 |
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

### FIN007-013 — Col:Trạng thái

| Field | Value |
|---|---|
| ID | FIN007-013 |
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

### FIN007-014 — Table:impact:Impact APAR-02

| Field | Value |
|---|---|
| ID | FIN007-014 |
| Tên | Table:impact:Impact APAR-02 |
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
| Related Items | FIN007-015 |

### FIN007-015 — Col:Chỉ số

| Field | Value |
|---|---|
| ID | FIN007-015 |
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

### FIN007-016 — Col:Trước

| Field | Value |
|---|---|
| ID | FIN007-016 |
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

### FIN007-017 — Col:Sau

| Field | Value |
|---|---|
| ID | FIN007-017 |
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

### FIN007-018 — Col:Thay đổi

| Field | Value |
|---|---|
| ID | FIN007-018 |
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

### FIN007-019 — Table:data:3

| Field | Value |
|---|---|
| ID | FIN007-019 |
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
| Format | Tuần | Chi gốc | Chi sau kéo | Δ |
| Example | Tuần, Chi gốc, Chi sau kéo |
| Business Rule | — |
| Related Items | FIN007-020 |

### FIN007-020 — Col:Tuần

| Field | Value |
|---|---|
| ID | FIN007-020 |
| Tên | Col:Tuần |
| Business Meaning | Cột Tuần của bảng data |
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

### FIN007-021 — Col:Chi gốc

| Field | Value |
|---|---|
| ID | FIN007-021 |
| Tên | Col:Chi gốc |
| Business Meaning | Cột Chi gốc của bảng data |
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

### FIN007-022 — Col:Chi sau kéo

| Field | Value |
|---|---|
| ID | FIN007-022 |
| Tên | Col:Chi sau kéo |
| Business Meaning | Cột Chi sau kéo của bảng data |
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

### FIN007-023 — Col:Δ

| Field | Value |
|---|---|
| ID | FIN007-023 |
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

### FIN007-024 — Table:data:4

| Field | Value |
|---|---|
| ID | FIN007-024 |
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
| Format | NCC | Số HĐ | Ngày PH | Hạn TT | Còn nợ | dpd | % hạn mức | Nhóm |
| Example | NCC, Số HĐ, Ngày PH |
| Business Rule | — |
| Related Items | FIN007-025 |

### FIN007-025 — Col:NCC

| Field | Value |
|---|---|
| ID | FIN007-025 |
| Tên | Col:NCC |
| Business Meaning | Cột NCC của bảng data |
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

### FIN007-026 — Col:Số HĐ

| Field | Value |
|---|---|
| ID | FIN007-026 |
| Tên | Col:Số HĐ |
| Business Meaning | Cột Số HĐ của bảng data |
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

### FIN007-027 — Col:Ngày PH

| Field | Value |
|---|---|
| ID | FIN007-027 |
| Tên | Col:Ngày PH |
| Business Meaning | Cột Ngày PH của bảng data |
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

### FIN007-028 — Col:Hạn TT

| Field | Value |
|---|---|
| ID | FIN007-028 |
| Tên | Col:Hạn TT |
| Business Meaning | Cột Hạn TT của bảng data |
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

### FIN007-029 — Col:Còn nợ

| Field | Value |
|---|---|
| ID | FIN007-029 |
| Tên | Col:Còn nợ |
| Business Meaning | Cột Còn nợ của bảng data |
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

### FIN007-030 — Col:dpd

| Field | Value |
|---|---|
| ID | FIN007-030 |
| Tên | Col:dpd |
| Business Meaning | Cột dpd của bảng data |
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

### FIN007-031 — Col:% hạn mức

| Field | Value |
|---|---|
| ID | FIN007-031 |
| Tên | Col:% hạn mức |
| Business Meaning | Cột % hạn mức của bảng data |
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

### FIN007-032 — Col:Nhóm

| Field | Value |
|---|---|
| ID | FIN007-032 |
| Tên | Col:Nhóm |
| Business Meaning | Cột Nhóm của bảng data |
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

### FIN007-033 — Table:data:5

| Field | Value |
|---|---|
| ID | FIN007-033 |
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
| Format | NCC | Số HĐ | Hạn TT | Số tiền | CK sớm | Tiết kiệm | Đưa vào dự báo dòng tiền |
| Example | NCC, Số HĐ, Hạn TT |
| Business Rule | — |
| Related Items | FIN007-034 |

### FIN007-034 — Col:NCC

| Field | Value |
|---|---|
| ID | FIN007-034 |
| Tên | Col:NCC |
| Business Meaning | Cột NCC của bảng data |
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

### FIN007-035 — Col:Số HĐ

| Field | Value |
|---|---|
| ID | FIN007-035 |
| Tên | Col:Số HĐ |
| Business Meaning | Cột Số HĐ của bảng data |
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

### FIN007-036 — Col:Hạn TT

| Field | Value |
|---|---|
| ID | FIN007-036 |
| Tên | Col:Hạn TT |
| Business Meaning | Cột Hạn TT của bảng data |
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

### FIN007-037 — Col:Số tiền

| Field | Value |
|---|---|
| ID | FIN007-037 |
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

### FIN007-038 — Col:CK sớm

| Field | Value |
|---|---|
| ID | FIN007-038 |
| Tên | Col:CK sớm |
| Business Meaning | Cột CK sớm của bảng data |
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

### FIN007-039 — Col:Tiết kiệm

| Field | Value |
|---|---|
| ID | FIN007-039 |
| Tên | Col:Tiết kiệm |
| Business Meaning | Cột Tiết kiệm của bảng data |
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

### FIN007-040 — Col:Đưa vào dự báo dòng tiền

| Field | Value |
|---|---|
| ID | FIN007-040 |
| Tên | Col:Đưa vào dự báo dòng tiền |
| Business Meaning | Cột Đưa vào dự báo dòng tiền của bảng data |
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

### FIN007-041 — Table:data:6

| Field | Value |
|---|---|
| ID | FIN007-041 |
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
| Format | Tháng | DPO | Δ | YoY | Phải trả | CK sớm | Chốt |
| Example | Tháng, DPO, Δ |
| Business Rule | — |
| Related Items | — |

### FIN007-042 — Col:Tháng

| Field | Value |
|---|---|
| ID | FIN007-042 |
| Tên | Col:Tháng |
| Business Meaning | Cột Tháng của bảng data |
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

### FIN007-043 — Col:DPO

| Field | Value |
|---|---|
| ID | FIN007-043 |
| Tên | Col:DPO |
| Business Meaning | Cột DPO của bảng data |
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

### FIN007-044 — Col:Δ

| Field | Value |
|---|---|
| ID | FIN007-044 |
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

### FIN007-045 — Col:YoY

| Field | Value |
|---|---|
| ID | FIN007-045 |
| Tên | Col:YoY |
| Business Meaning | Cột YoY của bảng data |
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

### FIN007-046 — Col:Phải trả

| Field | Value |
|---|---|
| ID | FIN007-046 |
| Tên | Col:Phải trả |
| Business Meaning | Cột Phải trả của bảng data |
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

### FIN007-047 — Col:CK sớm

| Field | Value |
|---|---|
| ID | FIN007-047 |
| Tên | Col:CK sớm |
| Business Meaning | Cột CK sớm của bảng data |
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

### FIN007-048 — Col:Chốt

| Field | Value |
|---|---|
| ID | FIN007-048 |
| Tên | Col:Chốt |
| Business Meaning | Cột Chốt của bảng data |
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

### FIN007-049 — apar02-slider-pull

| Field | Value |
|---|---|
| ID | FIN007-049 |
| Tên | apar02-slider-pull |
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
| Related Items | FIN007B items |


---

## Business Actions

### Action — NavigateIn

| Field | Value |
|---|---|
| Action Name | NavigateIn |
| Trigger | hash #MAIN-APAR-02 / sidebar |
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

### Action — time-preset:12 tháng

| Field | Value |
|---|---|
| Action Name | time-preset:12 tháng |
| Trigger | button «12 tháng» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — time-preset:24 tháng

| Field | Value |
|---|---|
| Action Name | time-preset:24 tháng |
| Trigger | button «24 tháng» |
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

### Action — open-sim:Thử kéo lịch trả sớm

| Field | Value |
|---|---|
| Action Name | open-sim:Thử kéo lịch trả sớm |
| Trigger | button «Thử kéo lịch trả sớm» |
| Input | current screen context (read-only snapshot) |
| Business Logic | Open modal FIN007B with sim draft state independent |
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
| Business Logic | Open modal FIN007A |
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
| Business Logic | Open modal FIN007D |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Xuất lịch TT

| Field | Value |
|---|---|
| Action Name | button:Xuất lịch TT |
| Trigger | button «Xuất lịch TT» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — primary:Đưa vào giả định dòng tiền

| Field | Value |
|---|---|
| Action Name | primary:Đưa vào giả định dòng tiền |
| Trigger | button «Đưa vào giả định dòng tiền» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Xuất lịch TT

| Field | Value |
|---|---|
| Action Name | button:Xuất lịch TT |
| Trigger | button «Xuất lịch TT» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Aging AP

| Field | Value |
|---|---|
| Action Name | button:Aging AP |
| Trigger | button «Aging AP» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Lịch đến hạn

| Field | Value |
|---|---|
| Action Name | button:Lịch đến hạn |
| Trigger | button «Lịch đến hạn» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — primary:Tất cả

| Field | Value |
|---|---|
| Action Name | primary:Tất cả |
| Trigger | button «Tất cả» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Trong hạn

| Field | Value |
|---|---|
| Action Name | button:Trong hạn |
| Trigger | button «Trong hạn» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:1–30

| Field | Value |
|---|---|
| Action Name | button:1–30 |
| Trigger | button «1–30» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:31–60

| Field | Value |
|---|---|
| Action Name | button:31–60 |
| Trigger | button «31–60» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:61–90

| Field | Value |
|---|---|
| Action Name | button:61–90 |
| Trigger | button «61–90» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:&gt;90

| Field | Value |
|---|---|
| Action Name | button:&gt;90 |
| Trigger | button «&gt;90» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:? DPO #19

| Field | Value |
|---|---|
| Action Name | button:? DPO #19 |
| Trigger | button «? DPO #19» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Mở DATA-04 AP

| Field | Value |
|---|---|
| Action Name | button:Mở DATA-04 AP |
| Trigger | button «Mở DATA-04 AP» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — primary:Đưa vào CF-02

| Field | Value |
|---|---|
| Action Name | primary:Đưa vào CF-02 |
| Trigger | button «Đưa vào CF-02» |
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
Copy read-only snapshot Position → Modal FIN007B state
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
| Screen → FIN007A/B/C/D | Open action | Read-only snapshot: periodId, position rows, question | Modal state init keys = snapshot copy | Modal refresh only | Modal edits không ghi L1 | Đóng modal = drop modal state |
| FIN007B → Screen | (Demo) không Commit | — | — | L1 không đổi | — | N/A |
| FIN007C → Screen | Đóng | — | — | L1 giữ nguyên | — | N/A |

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
5. Spec pack này độc lập với modal packs FIN007A–D (R26).
6. **Payment calendar / bunching:** `bunch = peak_week_AP / AP_due_28d` · demo alert nếu >35% · khớp Đến hạn 7 ngày với tiền khả dụng trước khi Sim kéo sớm (kéo sớm thường làm nặng tuần đỉnh).

---

## Data Source

| Source | Use |
|--------|-----|
| Markup `_src/screens/MAIN-APAR-02` | Structure + demo rows |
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
OpenSim → Modal FIN007B state (independent)  
OpenSupport → Modal FIN007C state (independent)  
CloseModal → L1 unchanged (unless future Commit contract)
