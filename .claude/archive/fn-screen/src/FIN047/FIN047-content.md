# FIN047 — Business / Content Spec (Screen)

> SPA hash: `UI-PERIOD-BAR` · Role: `chrome` · **Không mô tả layout** (xem `FIN047-doc.md`)  
> Depth-5: W1:inventory-ok · W3:R5-R17-R18-checked · W4:id-scheme+FIN047 · W5:baseline-consistent

## Screen Metadata

| Field | Value |
|-------|-------|
| Screen ID | FIN047 |
| SPA Hash | UI-PERIOD-BAR |
| Screen Name | Thanh kỳ chung đang neo periodId / RANGE cho màn Core thế nào? |
| Business Purpose | Surface `chrome` — đọc/quyết định/nạp/cấu hình theo Role Map |
| Owner | Product BA / CFO track (demo) |
| Permission | role:viewer+ (demo open) |

---

## Item Definition

### FIN047-001 — Screen question (H1)

| Field | Value |
|---|---|
| ID | FIN047-001 |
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
| Example | Thanh kỳ chung đang neo periodId / RANGE cho màn Core thế nào? |
| Business Rule | Một H1 / màn |
| Related Items | — |

### FIN047-002 — Period label

| Field | Value |
|---|---|
| ID | FIN047-002 |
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
| Related Items | FIN047-003 |

### FIN047-003 — Time.grain

| Field | Value |
|---|---|
| ID | FIN047-003 |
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
| Related Items | FIN047-time-apply |

### FIN047-004 — Time.mode

| Field | Value |
|---|---|
| ID | FIN047-004 |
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
| Related Items | FIN047-time-apply |

### FIN047-005 — Time.asOf

| Field | Value |
|---|---|
| ID | FIN047-005 |
| Tên | Time.asOf |
| Business Meaning | Tham số thời gian asOf |
| Control Type | date |
| Data Type | date |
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
| Related Items | FIN047-time-apply |

### FIN047-006 — Time.from

| Field | Value |
|---|---|
| ID | FIN047-006 |
| Tên | Time.from |
| Business Meaning | Tham số thời gian from |
| Control Type | date |
| Data Type | date |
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
| Related Items | FIN047-time-apply |

### FIN047-007 — Time.to

| Field | Value |
|---|---|
| ID | FIN047-007 |
| Tên | Time.to |
| Business Meaning | Tham số thời gian to |
| Control Type | date |
| Data Type | date |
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
| Related Items | FIN047-time-apply |

### FIN047-008 — Table:data:1

| Field | Value |
|---|---|
| ID | FIN047-008 |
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
| Format | Nhóm | Màn | Grains | Modes mặc định |
| Example | Nhóm, Màn, Grains |
| Business Rule | — |
| Related Items | — |

### FIN047-009 — Col:Nhóm

| Field | Value |
|---|---|
| ID | FIN047-009 |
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

### FIN047-010 — Col:Màn

| Field | Value |
|---|---|
| ID | FIN047-010 |
| Tên | Col:Màn |
| Business Meaning | Cột Màn của bảng data |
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

### FIN047-011 — Col:Grains

| Field | Value |
|---|---|
| ID | FIN047-011 |
| Tên | Col:Grains |
| Business Meaning | Cột Grains của bảng data |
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

### FIN047-012 — Col:Modes mặc định

| Field | Value |
|---|---|
| ID | FIN047-012 |
| Tên | Col:Modes mặc định |
| Business Meaning | Cột Modes mặc định của bảng data |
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
| Trigger | hash #UI-PERIOD-BAR / sidebar |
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

### Action — button:SET kỳ

| Field | Value |
|---|---|
| Action Name | button:SET kỳ |
| Trigger | a «SET kỳ» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — primary:Áp dụng

| Field | Value |
|---|---|
| Action Name | primary:Áp dụng |
| Trigger | button «Áp dụng» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:12M

| Field | Value |
|---|---|
| Action Name | button:12M |
| Trigger | button «12M» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:24M

| Field | Value |
|---|---|
| Action Name | button:24M |
| Trigger | button «24M» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — primary:8Q

| Field | Value |
|---|---|
| Action Name | primary:8Q |
| Trigger | button «8Q» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:5Y

| Field | Value |
|---|---|
| Action Name | button:5Y |
| Trigger | button «5Y» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:13W

| Field | Value |
|---|---|
| Action Name | button:13W |
| Trigger | button «13W» |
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

### Modal handoff (không “đồng bộ”)

| Direction | Trigger | Data | Mapping | Refresh | Conflict | Rollback |
|-----------|---------|------|---------|---------|----------|----------|
| Screen → FIN047A/B/C/D | Open action | Read-only snapshot: periodId, position rows, question | Modal state init keys = snapshot copy | Modal refresh only | Modal edits không ghi L1 | Đóng modal = drop modal state |
| FIN047B → Screen | (Demo) không Commit | — | — | L1 không đổi | — | N/A |
| FIN047C → Screen | Đóng | — | — | L1 giữ nguyên | — | N/A |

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

1. Role `chrome` quyết định chrome (không gắn Decision giả lên Setting).  
2. L1 không hash-jump (R5).  
3. Evidence/sim không nằm active L1 khi đã park (R17).  
4. Neo CT chỉ attribute / Explain — không jargon L1 (R16).  
5. Spec pack này độc lập với modal packs FIN047A–D (R26).

---

## Data Source

| Source | Use |
|--------|-----|
| Markup `_src/screens/UI-PERIOD-BAR` | Structure + demo rows |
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
OpenSim → Modal FIN047B state (independent)  
OpenSupport → Modal FIN047C state (independent)  
CloseModal → L1 unchanged (unless future Commit contract)
