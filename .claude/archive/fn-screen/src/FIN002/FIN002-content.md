# FIN002 — Business / Content Spec (Screen)

> SPA hash: `MAIN-CF-01` · Role: `decision` · **Không mô tả layout** (xem `FIN002-doc.md`)  
> Depth-5: W1:inventory-ok · W2:decision-position-focus · W3:R5-R17-R18-checked · W4:id-scheme+FIN002 · W5:baseline-consistent

## Screen Metadata

| Field | Value |
|-------|-------|
| Screen ID | FIN002 |
| SPA Hash | MAIN-CF-01 |
| Screen Name | Doanh nghiệp có đủ tiền để chi trả các cam kết trong kỳ tới không? |
| Business Purpose | Surface `decision` — đọc/quyết định/nạp/cấu hình theo Role Map |
| Owner | Product BA / CFO track (demo) |
| Permission | role:viewer+ (demo open) |

---

## Item Definition

### FIN002-001 — Screen question (H1)

| Field | Value |
|---|---|
| ID | FIN002-001 |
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
| Example | Doanh nghiệp có đủ tiền để chi trả các cam kết trong kỳ tới không? |
| Business Rule | Một H1 / màn |
| Related Items | — |

### FIN002-002 — Period label

| Field | Value |
|---|---|
| ID | FIN002-002 |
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
| Related Items | FIN002-003 |

### FIN002-003 — Time.grain

| Field | Value |
|---|---|
| ID | FIN002-003 |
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
| Related Items | FIN002-time-apply |

### FIN002-004 — Time.mode

| Field | Value |
|---|---|
| ID | FIN002-004 |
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
| Related Items | FIN002-time-apply |

### FIN002-005 — Time.asOf

| Field | Value |
|---|---|
| ID | FIN002-005 |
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
| Related Items | FIN002-time-apply |

### FIN002-006 — Time.from

| Field | Value |
|---|---|
| ID | FIN002-006 |
| Tên | Time.from |
| Business Meaning | Tham số thời gian from |
| Control Type | date |
| Data Type | date |
| Source | data-fd-time |
| Validation | from ≤ to; grain∈{D,W,M,Q,Y} |
| Required | Yes on Apply |
| Default Value | 2026-03-31 |
| Editable | Yes |
| ReadOnly | No |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | — |
| Example | — |
| Business Rule | R18 control grammar theo domain |
| Related Items | FIN002-time-apply |

### FIN002-007 — Time.to

| Field | Value |
|---|---|
| ID | FIN002-007 |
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
| Related Items | FIN002-time-apply |

### FIN002-008 — Table:position:1

| Field | Value |
|---|---|
| ID | FIN002-008 |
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
| Related Items | FIN002-009 |

### FIN002-009 — Col:Chỉ số

| Field | Value |
|---|---|
| ID | FIN002-009 |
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

### FIN002-010 — Col:Giá trị

| Field | Value |
|---|---|
| ID | FIN002-010 |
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

### FIN002-011 — Col:Ngưỡng

| Field | Value |
|---|---|
| ID | FIN002-011 |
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

### FIN002-012 — Col:Khoảng lệch

| Field | Value |
|---|---|
| ID | FIN002-012 |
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

### FIN002-013 — Col:Trạng thái

| Field | Value |
|---|---|
| ID | FIN002-013 |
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

### FIN002-014 — Table:data:2

| Field | Value |
|---|---|
| ID | FIN002-014 |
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
| Format | Kỳ | Thu | Chi | Số dư | Thay đổi |
| Example | Kỳ, Thu, Chi |
| Business Rule | — |
| Related Items | FIN002-015 |

### FIN002-015 — Col:Kỳ

| Field | Value |
|---|---|
| ID | FIN002-015 |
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

### FIN002-016 — Col:Thu

| Field | Value |
|---|---|
| ID | FIN002-016 |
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

### FIN002-017 — Col:Chi

| Field | Value |
|---|---|
| ID | FIN002-017 |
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

### FIN002-018 — Col:Số dư

| Field | Value |
|---|---|
| ID | FIN002-018 |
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

### FIN002-019 — Col:Thay đổi

| Field | Value |
|---|---|
| ID | FIN002-019 |
| Tên | Col:Thay đổi |
| Business Meaning | Cột Thay đổi của bảng data |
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

### FIN002-020 — Table:impact:Before After Impact

| Field | Value |
|---|---|
| ID | FIN002-020 |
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
| Format | Chỉ số | Trước | Sau | Thay đổi |
| Example | Chỉ số, Trước, Sau |
| Business Rule | — |
| Related Items | FIN002-021 |

### FIN002-021 — Col:Chỉ số

| Field | Value |
|---|---|
| ID | FIN002-021 |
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

### FIN002-022 — Col:Trước

| Field | Value |
|---|---|
| ID | FIN002-022 |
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

### FIN002-023 — Col:Sau

| Field | Value |
|---|---|
| ID | FIN002-023 |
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

### FIN002-024 — Col:Thay đổi

| Field | Value |
|---|---|
| ID | FIN002-024 |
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

### FIN002-025 — Table:data:4

| Field | Value |
|---|---|
| ID | FIN002-025 |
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
| Format | Tuần | VCB | TCB | BIDV | Quỹ TM | Tổng số dư | TT nhanh | TM |
| Example | Tuần, VCB, TCB |
| Business Rule | — |
| Related Items | FIN002-026 |

### FIN002-026 — Col:Tuần

| Field | Value |
|---|---|
| ID | FIN002-026 |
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

### FIN002-027 — Col:VCB

| Field | Value |
|---|---|
| ID | FIN002-027 |
| Tên | Col:VCB |
| Business Meaning | Cột VCB của bảng data |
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

### FIN002-028 — Col:TCB

| Field | Value |
|---|---|
| ID | FIN002-028 |
| Tên | Col:TCB |
| Business Meaning | Cột TCB của bảng data |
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

### FIN002-029 — Col:BIDV

| Field | Value |
|---|---|
| ID | FIN002-029 |
| Tên | Col:BIDV |
| Business Meaning | Cột BIDV của bảng data |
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

### FIN002-030 — Col:Quỹ TM

| Field | Value |
|---|---|
| ID | FIN002-030 |
| Tên | Col:Quỹ TM |
| Business Meaning | Cột Quỹ TM của bảng data |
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

### FIN002-031 — Col:Tổng số dư

| Field | Value |
|---|---|
| ID | FIN002-031 |
| Tên | Col:Tổng số dư |
| Business Meaning | Cột Tổng số dư của bảng data |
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

### FIN002-032 — Col:TT nhanh

| Field | Value |
|---|---|
| ID | FIN002-032 |
| Tên | Col:TT nhanh |
| Business Meaning | Cột TT nhanh của bảng data |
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

### FIN002-033 — Col:TM

| Field | Value |
|---|---|
| ID | FIN002-033 |
| Tên | Col:TM |
| Business Meaning | Cột TM của bảng data |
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

### FIN002-034 — Table:data:5

| Field | Value |
|---|---|
| ID | FIN002-034 |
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
| Format | Ngày GD | TK | Nội dung | Thu | Chi | Số dư | ĐC |  |
| Example | Ngày GD, TK, Nội dung |
| Business Rule | — |
| Related Items | FIN002-035 |

### FIN002-035 — Col:Ngày GD

| Field | Value |
|---|---|
| ID | FIN002-035 |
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

### FIN002-036 — Col:TK

| Field | Value |
|---|---|
| ID | FIN002-036 |
| Tên | Col:TK |
| Business Meaning | Cột TK của bảng data |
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

### FIN002-037 — Col:Nội dung

| Field | Value |
|---|---|
| ID | FIN002-037 |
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

### FIN002-038 — Col:Thu

| Field | Value |
|---|---|
| ID | FIN002-038 |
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

### FIN002-039 — Col:Chi

| Field | Value |
|---|---|
| ID | FIN002-039 |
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

### FIN002-040 — Col:Số dư

| Field | Value |
|---|---|
| ID | FIN002-040 |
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

### FIN002-041 — Col:ĐC

| Field | Value |
|---|---|
| ID | FIN002-041 |
| Tên | Col:ĐC |
| Business Meaning | Cột ĐC của bảng data |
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

### FIN002-042 — Col:

| Field | Value |
|---|---|
| ID | FIN002-042 |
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

### FIN002-043 — Table:data:6

| Field | Value |
|---|---|
| ID | FIN002-043 |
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
| Format | Ngày GD | Nội dung | Thu | Chi | Số dư sau GD | Đối chiếu | Nguồn |
| Example | Ngày GD, Nội dung, Thu |
| Business Rule | — |
| Related Items | FIN002-044 |

### FIN002-044 — Col:Ngày GD

| Field | Value |
|---|---|
| ID | FIN002-044 |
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

### FIN002-045 — Col:Nội dung

| Field | Value |
|---|---|
| ID | FIN002-045 |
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

### FIN002-046 — Col:Thu

| Field | Value |
|---|---|
| ID | FIN002-046 |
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

### FIN002-047 — Col:Chi

| Field | Value |
|---|---|
| ID | FIN002-047 |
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

### FIN002-048 — Col:Số dư sau GD

| Field | Value |
|---|---|
| ID | FIN002-048 |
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

### FIN002-049 — Col:Đối chiếu

| Field | Value |
|---|---|
| ID | FIN002-049 |
| Tên | Col:Đối chiếu |
| Business Meaning | Cột Đối chiếu của bảng data |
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

### FIN002-050 — Col:Nguồn

| Field | Value |
|---|---|
| ID | FIN002-050 |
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

### FIN002-051 — Table:data:7

| Field | Value |
|---|---|
| ID | FIN002-051 |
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
| Format | Ngày GD | Nội dung | Thu | Chi | Số dư sau GD | Đối chiếu | Nguồn |
| Example | Ngày GD, Nội dung, Thu |
| Business Rule | — |
| Related Items | FIN002-052 |

### FIN002-052 — Col:Ngày GD

| Field | Value |
|---|---|
| ID | FIN002-052 |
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

### FIN002-053 — Col:Nội dung

| Field | Value |
|---|---|
| ID | FIN002-053 |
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

### FIN002-054 — Col:Thu

| Field | Value |
|---|---|
| ID | FIN002-054 |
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

### FIN002-055 — Col:Chi

| Field | Value |
|---|---|
| ID | FIN002-055 |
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

### FIN002-056 — Col:Số dư sau GD

| Field | Value |
|---|---|
| ID | FIN002-056 |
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

### FIN002-057 — Col:Đối chiếu

| Field | Value |
|---|---|
| ID | FIN002-057 |
| Tên | Col:Đối chiếu |
| Business Meaning | Cột Đối chiếu của bảng data |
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

### FIN002-058 — Col:Nguồn

| Field | Value |
|---|---|
| ID | FIN002-058 |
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

### FIN002-059 — Table:data:8

| Field | Value |
|---|---|
| ID | FIN002-059 |
| Tên | Table:data:8 |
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
| Format | Ngày GD | Nội dung | Thu | Chi | Số dư sau GD | Đối chiếu | Nguồn |
| Example | Ngày GD, Nội dung, Thu |
| Business Rule | — |
| Related Items | FIN002-060 |

### FIN002-060 — Col:Ngày GD

| Field | Value |
|---|---|
| ID | FIN002-060 |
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

### FIN002-061 — Col:Nội dung

| Field | Value |
|---|---|
| ID | FIN002-061 |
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

### FIN002-062 — Col:Thu

| Field | Value |
|---|---|
| ID | FIN002-062 |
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

### FIN002-063 — Col:Chi

| Field | Value |
|---|---|
| ID | FIN002-063 |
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

### FIN002-064 — Col:Số dư sau GD

| Field | Value |
|---|---|
| ID | FIN002-064 |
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

### FIN002-065 — Col:Đối chiếu

| Field | Value |
|---|---|
| ID | FIN002-065 |
| Tên | Col:Đối chiếu |
| Business Meaning | Cột Đối chiếu của bảng data |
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

### FIN002-066 — Col:Nguồn

| Field | Value |
|---|---|
| ID | FIN002-066 |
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

### FIN002-067 — Table:data:9

| Field | Value |
|---|---|
| ID | FIN002-067 |
| Tên | Table:data:9 |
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
| Format | Ngày | Nội dung phiếu | Thu | Chi | Số dư sau GD | Đối chiếu |
| Example | Ngày, Nội dung phiếu, Thu |
| Business Rule | — |
| Related Items | — |

### FIN002-068 — Col:Ngày

| Field | Value |
|---|---|
| ID | FIN002-068 |
| Tên | Col:Ngày |
| Business Meaning | Cột Ngày của bảng data |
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

### FIN002-069 — Col:Nội dung phiếu

| Field | Value |
|---|---|
| ID | FIN002-069 |
| Tên | Col:Nội dung phiếu |
| Business Meaning | Cột Nội dung phiếu của bảng data |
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

### FIN002-070 — Col:Thu

| Field | Value |
|---|---|
| ID | FIN002-070 |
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

### FIN002-071 — Col:Chi

| Field | Value |
|---|---|
| ID | FIN002-071 |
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

### FIN002-072 — Col:Số dư sau GD

| Field | Value |
|---|---|
| ID | FIN002-072 |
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

### FIN002-073 — Col:Đối chiếu

| Field | Value |
|---|---|
| ID | FIN002-073 |
| Tên | Col:Đối chiếu |
| Business Meaning | Cột Đối chiếu của bảng data |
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

### FIN002-074 — cf01-slider-inflow

| Field | Value |
|---|---|
| ID | FIN002-074 |
| Tên | cf01-slider-inflow |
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
| Related Items | FIN002B items |

### FIN002-075 — cf01-slider-expense

| Field | Value |
|---|---|
| ID | FIN002-075 |
| Tên | cf01-slider-expense |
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
| Related Items | FIN002B items |


---

## Business Actions

### Action — NavigateIn

| Field | Value |
|---|---|
| Action Name | NavigateIn |
| Trigger | hash #MAIN-CF-01 / sidebar |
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

### Action — time-preset:4 tuần

| Field | Value |
|---|---|
| Action Name | time-preset:4 tuần |
| Trigger | button «4 tuần» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — time-preset:13 tuần

| Field | Value |
|---|---|
| Action Name | time-preset:13 tuần |
| Trigger | button «13 tuần» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — time-preset:90 ngày

| Field | Value |
|---|---|
| Action Name | time-preset:90 ngày |
| Trigger | button «90 ngày» |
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

### Action — primary:Đồng bộ lại ngay

| Field | Value |
|---|---|
| Action Name | primary:Đồng bộ lại ngay |
| Trigger | button «Đồng bộ lại ngay» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Kiểm tra lịch nạp

| Field | Value |
|---|---|
| Action Name | button:Kiểm tra lịch nạp |
| Trigger | a «Kiểm tra lịch nạp» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — primary:Lưu và bắt đầu đồng bộ

| Field | Value |
|---|---|
| Action Name | primary:Lưu và bắt đầu đồng bộ |
| Trigger | button «Lưu và bắt đầu đồng bộ» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Cấu hình đầy đủ tại màn nguồn tiền

| Field | Value |
|---|---|
| Action Name | button:Cấu hình đầy đủ tại màn nguồn tiền |
| Trigger | a «Cấu hình đầy đủ tại màn nguồn tiền» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — primary:Làm mới số dư

| Field | Value |
|---|---|
| Action Name | primary:Làm mới số dư |
| Trigger | button «Làm mới số dư» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Giải thích chỉ số

| Field | Value |
|---|---|
| Action Name | button:Giải thích chỉ số |
| Trigger | button «Giải thích chỉ số» |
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
Copy read-only snapshot Position → Modal FIN002B state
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
| Screen → FIN002A/B/C/D | Open action | Read-only snapshot: periodId, position rows, question | Modal state init keys = snapshot copy | Modal refresh only | Modal edits không ghi L1 | Đóng modal = drop modal state |
| FIN002B → Screen | (Demo) không Commit | — | — | L1 không đổi | — | N/A |
| FIN002C → Screen | Đóng | — | — | L1 giữ nguyên | — | N/A |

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
5. Spec pack này độc lập với modal packs FIN002A–D (R26).

---

## Data Source

| Source | Use |
|--------|-----|
| Markup `_src/screens/MAIN-CF-01` | Structure + demo rows |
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
OpenSim → Modal FIN002B state (independent)  
OpenSupport → Modal FIN002C state (independent)  
CloseModal → L1 unchanged (unless future Commit contract)

---

## Depth rule — GL↔bank reconcile (M3/M4)

1. **Đo:** `var_pct = |Σ NH(asOf) − TIEN_BCTC| / TIEN_BCTC`
2. **Ngưỡng:** materiality từ SET-DATA-03 (demo 2%)
3. **Cảnh báo:** `var_pct ≥ materiality` → Position trạng thái Cảnh báo; Focus không cho tin tuyệt đối
4. **Stale:** mọi TK stale → ưu tiên nạp DATA-03 trước Sim/quyết
5. **Neo:** #12 Quick · #13 Cash ratio trên tiền khả dụng
