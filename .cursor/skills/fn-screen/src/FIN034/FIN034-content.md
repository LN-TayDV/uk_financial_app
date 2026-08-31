# FIN034 — Business / Content Spec (Screen)

> SPA hash: `SET-APAR-01` · Role: `setting` · **Không mô tả layout** (xem `FIN034-doc.md`)  
> Depth-5: W1:inventory-ok · W2:setting-no-fake-position · W3:R5-R17-R18-checked · W4:id-scheme+FIN034 · W5:baseline-consistent

## Screen Metadata

| Field | Value |
|-------|-------|
| Screen ID | FIN034 |
| SPA Hash | SET-APAR-01 |
| Screen Name | Ngưỡng hạn mức khách nào đang nuôi cảnh báo công nợ (R4)? |
| Business Purpose | Surface `setting` — đọc/quyết định/nạp/cấu hình theo Role Map |
| Owner | Product BA / CFO track (demo) |
| Permission | role:viewer+ (demo open) |

---

## Item Definition

### FIN034-001 — Screen question (H1)

| Field | Value |
|---|---|
| ID | FIN034-001 |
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
| Example | Ngưỡng hạn mức khách nào đang nuôi cảnh báo công nợ (R4)? |
| Business Rule | Một H1 / màn |
| Related Items | — |

### FIN034-002 — Period label

| Field | Value |
|---|---|
| ID | FIN034-002 |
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
| Related Items | FIN034-003 |

### FIN034-003 — Table:data:1

| Field | Value |
|---|---|
| ID | FIN034-003 |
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
| Format | Đối tác | Loại | Hạn mức | Số ngày nợ | % CK sớm | % cảnh báo |  |
| Example | Đối tác, Loại, Hạn mức |
| Business Rule | — |
| Related Items | FIN034-004 |

### FIN034-004 — Col:Đối tác

| Field | Value |
|---|---|
| ID | FIN034-004 |
| Tên | Col:Đối tác |
| Business Meaning | Cột Đối tác của bảng data |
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

### FIN034-005 — Col:Loại

| Field | Value |
|---|---|
| ID | FIN034-005 |
| Tên | Col:Loại |
| Business Meaning | Cột Loại của bảng data |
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

### FIN034-006 — Col:Hạn mức

| Field | Value |
|---|---|
| ID | FIN034-006 |
| Tên | Col:Hạn mức |
| Business Meaning | Cột Hạn mức của bảng data |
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

### FIN034-007 — Col:Số ngày nợ

| Field | Value |
|---|---|
| ID | FIN034-007 |
| Tên | Col:Số ngày nợ |
| Business Meaning | Cột Số ngày nợ của bảng data |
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

### FIN034-008 — Col:% CK sớm

| Field | Value |
|---|---|
| ID | FIN034-008 |
| Tên | Col:% CK sớm |
| Business Meaning | Cột % CK sớm của bảng data |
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

### FIN034-009 — Col:% cảnh báo

| Field | Value |
|---|---|
| ID | FIN034-009 |
| Tên | Col:% cảnh báo |
| Business Meaning | Cột % cảnh báo của bảng data |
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

### FIN034-010 — Col:

| Field | Value |
|---|---|
| ID | FIN034-010 |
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

### FIN034-011 — Table:data:2

| Field | Value |
|---|---|
| ID | FIN034-011 |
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
| Format | Đối tác | 2025-Q3 | 2025-Q4 | 2026-Q1 | 2026-Q2 (hiện tại) | Xu hướng |
| Example | Đối tác, 2025-Q3, 2025-Q4 |
| Business Rule | — |
| Related Items | FIN034-012 |

### FIN034-012 — Col:Đối tác

| Field | Value |
|---|---|
| ID | FIN034-012 |
| Tên | Col:Đối tác |
| Business Meaning | Cột Đối tác của bảng data |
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

### FIN034-013 — Col:2025-Q3

| Field | Value |
|---|---|
| ID | FIN034-013 |
| Tên | Col:2025-Q3 |
| Business Meaning | Cột 2025-Q3 của bảng data |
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

### FIN034-014 — Col:2025-Q4

| Field | Value |
|---|---|
| ID | FIN034-014 |
| Tên | Col:2025-Q4 |
| Business Meaning | Cột 2025-Q4 của bảng data |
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

### FIN034-015 — Col:2026-Q1

| Field | Value |
|---|---|
| ID | FIN034-015 |
| Tên | Col:2026-Q1 |
| Business Meaning | Cột 2026-Q1 của bảng data |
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

### FIN034-016 — Col:2026-Q2 (hiện tại)

| Field | Value |
|---|---|
| ID | FIN034-016 |
| Tên | Col:2026-Q2 (hiện tại) |
| Business Meaning | Cột 2026-Q2 (hiện tại) của bảng data |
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

### FIN034-017 — Col:Xu hướng

| Field | Value |
|---|---|
| ID | FIN034-017 |
| Tên | Col:Xu hướng |
| Business Meaning | Cột Xu hướng của bảng data |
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

### FIN034-018 — Table:data:3

| Field | Value |
|---|---|
| ID | FIN034-018 |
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
| Format | Mã nhóm tuổi nợ | Nhãn VN | Số ngày quá hạn | Áp dụng |
| Example | Mã nhóm tuổi nợ, Nhãn VN, Số ngày quá hạn |
| Business Rule | — |
| Related Items | — |

### FIN034-019 — Col:Mã nhóm tuổi nợ

| Field | Value |
|---|---|
| ID | FIN034-019 |
| Tên | Col:Mã nhóm tuổi nợ |
| Business Meaning | Cột Mã nhóm tuổi nợ của bảng data |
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

### FIN034-020 — Col:Nhãn VN

| Field | Value |
|---|---|
| ID | FIN034-020 |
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

### FIN034-021 — Col:Số ngày quá hạn

| Field | Value |
|---|---|
| ID | FIN034-021 |
| Tên | Col:Số ngày quá hạn |
| Business Meaning | Cột Số ngày quá hạn của bảng data |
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

### FIN034-022 — Col:Áp dụng

| Field | Value |
|---|---|
| ID | FIN034-022 |
| Tên | Col:Áp dụng |
| Business Meaning | Cột Áp dụng của bảng data |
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
| Trigger | hash #SET-APAR-01 / sidebar |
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

### Action — button:← Tình hình DN

| Field | Value |
|---|---|
| Action Name | button:← Tình hình DN |
| Trigger | a «← Tình hình DN» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Input Hub

| Field | Value |
|---|---|
| Action Name | button:Input Hub |
| Trigger | a «Input Hub» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Hạn mức đối tác

| Field | Value |
|---|---|
| Action Name | button:Hạn mức đối tác |
| Trigger | button «Hạn mức đối tác» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Chuẩn phân tuổi nợ (chỉ đọc)

| Field | Value |
|---|---|
| Action Name | button:Chuẩn phân tuổi nợ (chỉ đọc) |
| Trigger | button «Chuẩn phân tuổi nợ (chỉ đọc)» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Thêm đối tác

| Field | Value |
|---|---|
| Action Name | button:Thêm đối tác |
| Trigger | button «Thêm đối tác» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Nhập dữ liệu gốc

| Field | Value |
|---|---|
| Action Name | button:Nhập dữ liệu gốc |
| Trigger | button «Nhập dữ liệu gốc» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Sửa

| Field | Value |
|---|---|
| Action Name | button:Sửa |
| Trigger | button «Sửa» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Sửa

| Field | Value |
|---|---|
| Action Name | button:Sửa |
| Trigger | button «Sửa» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Sửa

| Field | Value |
|---|---|
| Action Name | button:Sửa |
| Trigger | button «Sửa» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — primary:Lưu

| Field | Value |
|---|---|
| Action Name | primary:Lưu |
| Trigger | button «Lưu» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Hủy

| Field | Value |
|---|---|
| Action Name | button:Hủy |
| Trigger | button «Hủy» |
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
| Screen → FIN034A/B/C/D | Open action | Read-only snapshot: periodId, position rows, question | Modal state init keys = snapshot copy | Modal refresh only | Modal edits không ghi L1 | Đóng modal = drop modal state |
| FIN034B → Screen | (Demo) không Commit | — | — | L1 không đổi | — | N/A |
| FIN034C → Screen | Đóng | — | — | L1 giữ nguyên | — | N/A |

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

1. Role `setting` quyết định chrome (không gắn Decision giả lên Setting).  
2. L1 không hash-jump (R5).  
3. Evidence/sim không nằm active L1 khi đã park (R17).  
4. Neo CT chỉ attribute / Explain — không jargon L1 (R16).  
5. Spec pack này độc lập với modal packs FIN034A–D (R26).

---

## Data Source

| Source | Use |
|--------|-----|
| Markup `_src/screens/SET-APAR-01` | Structure + demo rows |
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
OpenSim → Modal FIN034B state (independent)  
OpenSupport → Modal FIN034C state (independent)  
CloseModal → L1 unchanged (unless future Commit contract)
