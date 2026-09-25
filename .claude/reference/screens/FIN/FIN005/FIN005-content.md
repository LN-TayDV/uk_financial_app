# FIN005 — Business / Content Spec (Screen)

> SPA hash: `MAIN-CF-04` · Role: `decision` · **Không mô tả layout** (xem `FIN005-doc.md`)  
> Depth-5: W1:inventory-ok · W3:R5-R17-R18-checked · W4:id-scheme+FIN005 · W5:baseline-consistent

## Screen Metadata

| Field | Value |
|-------|-------|
| Screen ID | FIN005 |
| SPA Hash | MAIN-CF-04 |
| Screen Name | Exposure FX và hợp đồng phái sinh có vượt hạn mức / biên độ chính sách không? |
| Business Purpose | Surface `decision` — đo open FX vs limit + breach band; Fed by SET-CF-03 |
| Owner | Product BA / CFO track (demo) |
| Permission | role:viewer+ (demo open) |

---

## Item Definition

### FIN005-001 — Screen question (H1)

| Field | Value |
|---|---|
| ID | FIN005-001 |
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
| Example | Rủi ro tỷ giá đang đe dọa dòng tiền và cam kết vay thế nào? |
| Business Rule | Một H1 / màn |
| Related Items | — |

### FIN005-002 — Period label

| Field | Value |
|---|---|
| ID | FIN005-002 |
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
| Related Items | FIN005-003 |

### FIN005-003 — Table:position:1

| Field | Value |
|---|---|
| ID | FIN005-003 |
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
| Related Items | FIN005-004 |

### FIN005-004 — Col:Chỉ số

| Field | Value |
|---|---|
| ID | FIN005-004 |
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

### FIN005-005 — Col:Giá trị

| Field | Value |
|---|---|
| ID | FIN005-005 |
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

### FIN005-006 — Col:Ngưỡng

| Field | Value |
|---|---|
| ID | FIN005-006 |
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

### FIN005-007 — Col:Khoảng lệch

| Field | Value |
|---|---|
| ID | FIN005-007 |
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

### FIN005-008 — Col:Trạng thái

| Field | Value |
|---|---|
| ID | FIN005-008 |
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

### FIN005-009 — Table:impact:Before After Impact

| Field | Value |
|---|---|
| ID | FIN005-009 |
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
| Related Items | FIN005-010 |

### FIN005-010 — Col:Chỉ số

| Field | Value |
|---|---|
| ID | FIN005-010 |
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

### FIN005-011 — Col:Trước

| Field | Value |
|---|---|
| ID | FIN005-011 |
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

### FIN005-012 — Col:Sau

| Field | Value |
|---|---|
| ID | FIN005-012 |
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

### FIN005-013 — Col:Ý nghĩa

| Field | Value |
|---|---|
| ID | FIN005-013 |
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

### FIN005-014 — Table:data:3

| Field | Value |
|---|---|
| ID | FIN005-014 |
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
| Format | Kỳ | Exposure ròng | Đã hedge | Hedge ratio | Chi phí hedge | Tỷ giá tham chiếu VCB |
| Example | Kỳ, Exposure ròng, Đã hedge |
| Business Rule | — |
| Related Items | FIN005-015 |

### FIN005-015 — Col:Kỳ

| Field | Value |
|---|---|
| ID | FIN005-015 |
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

### FIN005-016 — Col:Exposure ròng

| Field | Value |
|---|---|
| ID | FIN005-016 |
| Tên | Col:Exposure ròng |
| Business Meaning | Cột Exposure ròng của bảng data |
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

### FIN005-017 — Col:Đã hedge

| Field | Value |
|---|---|
| ID | FIN005-017 |
| Tên | Col:Đã hedge |
| Business Meaning | Cột Đã hedge của bảng data |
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

### FIN005-018 — Col:Hedge ratio

| Field | Value |
|---|---|
| ID | FIN005-018 |
| Tên | Col:Hedge ratio |
| Business Meaning | Cột Hedge ratio của bảng data |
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

### FIN005-019 — Col:Chi phí hedge

| Field | Value |
|---|---|
| ID | FIN005-019 |
| Tên | Col:Chi phí hedge |
| Business Meaning | Cột Chi phí hedge của bảng data |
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

### FIN005-020 — Col:Tỷ giá tham chiếu VCB

| Field | Value |
|---|---|
| ID | FIN005-020 |
| Tên | Col:Tỷ giá tham chiếu VCB |
| Business Meaning | Cột Tỷ giá tham chiếu VCB của bảng data |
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

### FIN005-021 — Table:data:4

| Field | Value |
|---|---|
| ID | FIN005-021 |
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
| Format | Loại HĐ | TCTD đối tác | Ngoại tệ | Số tiền | Tỷ giá kỳ hạn | Lệch so với tham chiếu | Ngày đáo hạn | Trạng thái |
| Example | Loại HĐ, TCTD đối tác, Ngoại tệ |
| Business Rule | — |
| Related Items | — |

### FIN005-022 — Col:Loại HĐ

| Field | Value |
|---|---|
| ID | FIN005-022 |
| Tên | Col:Loại HĐ |
| Business Meaning | Cột Loại HĐ của bảng data |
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

### FIN005-023 — Col:TCTD đối tác

| Field | Value |
|---|---|
| ID | FIN005-023 |
| Tên | Col:TCTD đối tác |
| Business Meaning | Cột TCTD đối tác của bảng data |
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

### FIN005-024 — Col:Ngoại tệ

| Field | Value |
|---|---|
| ID | FIN005-024 |
| Tên | Col:Ngoại tệ |
| Business Meaning | Cột Ngoại tệ của bảng data |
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

### FIN005-025 — Col:Số tiền

| Field | Value |
|---|---|
| ID | FIN005-025 |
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

### FIN005-026 — Col:Tỷ giá kỳ hạn

| Field | Value |
|---|---|
| ID | FIN005-026 |
| Tên | Col:Tỷ giá kỳ hạn |
| Business Meaning | Cột Tỷ giá kỳ hạn của bảng data |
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

### FIN005-027 — Col:Lệch so với tham chiếu

| Field | Value |
|---|---|
| ID | FIN005-027 |
| Tên | Col:Lệch so với tham chiếu |
| Business Meaning | Cột Lệch so với tham chiếu của bảng data |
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

### FIN005-028 — Col:Ngày đáo hạn

| Field | Value |
|---|---|
| ID | FIN005-028 |
| Tên | Col:Ngày đáo hạn |
| Business Meaning | Cột Ngày đáo hạn của bảng data |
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

### FIN005-029 — Col:Trạng thái

| Field | Value |
|---|---|
| ID | FIN005-029 |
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


---

## Business Actions

### Action — NavigateIn

| Field | Value |
|---|---|
| Action Name | NavigateIn |
| Trigger | hash #MAIN-CF-04 / sidebar |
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

### Action — result:Kết quả

| Field | Value |
|---|---|
| Action Name | result:Kết quả |
| Trigger | button «Kết quả» |
| Input | current screen context (read-only snapshot) |
| Business Logic | Open modal FIN005A |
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
| Business Logic | Open modal FIN005D |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — primary:Rà TCTD phái sinh (SET-CF-03)

| Field | Value |
|---|---|
| Action Name | primary:Rà TCTD phái sinh (SET-CF-03) |
| Trigger | a «Rà TCTD phái sinh (SET-CF-03)» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:TCTD phái sinh

| Field | Value |
|---|---|
| Action Name | button:TCTD phái sinh |
| Trigger | a «TCTD phái sinh» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:SET-CF-03

| Field | Value |
|---|---|
| Action Name | button:SET-CF-03 |
| Trigger | a «SET-CF-03» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — primary:Xuất Excel

| Field | Value |
|---|---|
| Action Name | primary:Xuất Excel |
| Trigger | button «Xuất Excel» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:→ SET-CF-03 TCTD phái sinh

| Field | Value |
|---|---|
| Action Name | button:→ SET-CF-03 TCTD phái sinh |
| Trigger | a «→ SET-CF-03 TCTD phái sinh» |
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
Copy read-only snapshot Position → Modal FIN005B state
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
| Screen → FIN005A/B/C/D | Open action | Read-only snapshot: periodId, position rows, question | Modal state init keys = snapshot copy | Modal refresh only | Modal edits không ghi L1 | Đóng modal = drop modal state |
| FIN005B → Screen | (Demo) không Commit | — | — | L1 không đổi | — | N/A |
| FIN005C → Screen | Đóng | — | — | L1 giữ nguyên | — | N/A |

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

1. Role `decision` — Position đo open exposure vs limit + lệch HĐ vs ±band (SET-CF-03).  
2. **M3/M4:** `data-fd-fx=unhedged` (720k vs ≤500k) · `data-fd-fx=band` (+5,38% vs ±5%).  
3. Hedge ratio ≥ mục tiêu không đủ nếu open vẫn vượt limit.  
4. Fed by SET-CF-03 (TCTD · loại HĐ · biên độ).  
5. Role `decision` quyết định chrome (không gắn Decision giả lên Setting).  
2. L1 không hash-jump (R5).  
3. Evidence/sim không nằm active L1 khi đã park (R17).  
4. Neo CT chỉ attribute / Explain — không jargon L1 (R16).  
5. Spec pack này độc lập với modal packs FIN005A–D (R26).

---

## Data Source

| Source | Use |
|--------|-----|
| Markup `_src/screens/MAIN-CF-04` | Structure + demo rows |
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
OpenSim → Modal FIN005B state (independent)  
OpenSupport → Modal FIN005C state (independent)  
CloseModal → L1 unchanged (unless future Commit contract)
