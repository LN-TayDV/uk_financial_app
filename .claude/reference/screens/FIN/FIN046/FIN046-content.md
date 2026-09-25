# FIN046 — Business / Content Spec (Screen)

> SPA hash: `UI-EXPLAIN` · Role: `modal` · **Không mô tả layout** (xem `FIN046-doc.md`)  
> Depth-5: W1:inventory-ok · W3:R5-R17-R18-checked · W4:id-scheme+FIN046 · W5:baseline-consistent

## Screen Metadata

| Field | Value |
|-------|-------|
| Screen ID | FIN046 |
| SPA Hash | UI-EXPLAIN |
| Screen Name | Chỉ số này nghĩa là gì, nguồn đâu, tin được mức nào? |
| Business Purpose | Surface `modal` — đọc/quyết định/nạp/cấu hình theo Role Map |
| Owner | Product BA / CFO track (demo) |
| Permission | role:viewer+ (demo open) |

---

## Item Definition

### FIN046-001 — Screen question (H1)

| Field | Value |
|---|---|
| ID | FIN046-001 |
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
| Example | Chỉ số này nghĩa là gì, nguồn đâu, tin được mức nào? |
| Business Rule | Một H1 / màn |
| Related Items | — |

### FIN046-002 — Period label

| Field | Value |
|---|---|
| ID | FIN046-002 |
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
| Related Items | FIN046-003 |


---

## Business Actions

### Action — NavigateIn

| Field | Value |
|---|---|
| Action Name | NavigateIn |
| Trigger | hash #UI-EXPLAIN / sidebar |
| Input | screen id |
| Business Logic | Activate screen-section; declutter; refresh ProductModals |
| Validation | — |
| Output | L1 rendered |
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

### Action — button:→ dòng BCTC

| Field | Value |
|---|---|
| Action Name | button:→ dòng BCTC |
| Trigger | a «→ dòng BCTC» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:→ dòng BCTC

| Field | Value |
|---|---|
| Action Name | button:→ dòng BCTC |
| Trigger | a «→ dòng BCTC» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:→ dòng BCTC

| Field | Value |
|---|---|
| Action Name | button:→ dòng BCTC |
| Trigger | a «→ dòng BCTC» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Sao chép giải thích

| Field | Value |
|---|---|
| Action Name | button:Sao chép giải thích |
| Trigger | button «Sao chép giải thích» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — primary:Mở FORM #30

| Field | Value |
|---|---|
| Action Name | primary:Mở FORM #30 |
| Trigger | a «Mở FORM #30» |
| Input | current screen context (read-only snapshot) |
| Business Logic | UI action on surface |
| Validation | — |
| Output | Modal open OR L1 feedback |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |

### Action — button:Mở DATA

| Field | Value |
|---|---|
| Action Name | button:Mở DATA |
| Trigger | a «Mở DATA» |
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
| Screen → FIN046A/B/C/D | Open action | Read-only snapshot: periodId, position rows, question | Modal state init keys = snapshot copy | Modal refresh only | Modal edits không ghi L1 | Đóng modal = drop modal state |
| FIN046B → Screen | (Demo) không Commit | — | — | L1 không đổi | — | N/A |
| FIN046C → Screen | Đóng | — | — | L1 giữ nguyên | — | N/A |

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

1. Role `modal` quyết định chrome (không gắn Decision giả lên Setting).  
2. L1 không hash-jump (R5).  
3. Evidence/sim không nằm active L1 khi đã park (R17).  
4. Neo CT chỉ attribute / Explain — không jargon L1 (R16).  
5. Spec pack này độc lập với modal packs FIN046A–D (R26).

---

## Data Source

| Source | Use |
|--------|-----|
| Markup `_src/screens/UI-EXPLAIN` | Structure + demo rows |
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
OpenSim → Modal FIN046B state (independent)  
OpenSupport → Modal FIN046C state (independent)  
CloseModal → L1 unchanged (unless future Commit contract)
