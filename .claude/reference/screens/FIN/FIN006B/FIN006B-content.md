# FIN006B — Business / Content Spec (Modal)

> Parent SPA: `MAIN-APAR-01` (M006) · Modal **Thử giả định**  
> **State / Validation / Workflow / CRUD riêng** — không dùng chung state Main.  
> Depth-5: W1:inventory-ok · W2:modal-independent-state · W3:R5-R17-R18-checked · W4:id-scheme+FIN006B · W5:baseline-consistent

## Screen Metadata

| Field | Value |
|-------|-------|
| Screen ID | FIN006B |
| Screen Name | Thử giả định — MAIN-APAR-01 |
| Business Purpose | Mô phỏng giả định · Impact · chart |
| Owner | Same track as parent (demo) |
| Permission | role:viewer+ |

---

## Item Definition

### FIN006B-001 — Modal title

| Field | Value |
|---|---|
| ID | FIN006B-001 |
| Tên | Modal title |
| Business Meaning | Thử giả định |
| Control Type | heading |
| Data Type | string |
| Source | runtime open() |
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
| Example | Thử giả định |
| Business Rule | Title thuộc modal state |
| Related Items | — |

### FIN006B-002 — Snapshot.periodId

| Field | Value |
|---|---|
| ID | FIN006B-002 |
| Tên | Snapshot.periodId |
| Business Meaning | Bản sao kỳ từ L1 lúc mở |
| Control Type | text |
| Data Type | periodId |
| Source | copy-on-open from parent |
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
| Example | — |
| Business Rule | Không two-way bind với parent |
| Related Items | M006-002 |

### FIN006B-003 — Snapshot.position

| Field | Value |
|---|---|
| ID | FIN006B-003 |
| Tên | Snapshot.position |
| Business Meaning | Bản sao hàng Position lúc mở |
| Control Type | grid |
| Data Type | table |
| Source | copy-on-open |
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
| Example | — |
| Business Rule | Modal tự refresh nội bộ; không ghi L1 |
| Related Items | — |

### FIN006B-004 — Sim.utilSlider

| Field | Value |
|---|---|
| ID | FIN006B-004 |
| Tên | Sim.utilSlider |
| Business Meaning | Tham số giả định chính |
| Control Type | slider |
| Data Type | number |
| Source | modal local state |
| Validation | min≤v≤max |
| Required | No |
| Default Value | 72 (CFO-02 demo) / screen default |
| Editable | Yes |
| ReadOnly | No |
| Visible Condition | Always on surface |
| Permission | role:viewer+ |
| Placeholder | — |
| Tooltip | — |
| Format | — |
| Example | — |
| Business Rule | Recalc impact trong modal only |
| Related Items | — |

### FIN006B-005 — Sim.impactTable

| Field | Value |
|---|---|
| ID | FIN006B-005 |
| Tên | Sim.impactTable |
| Business Meaning | Trước/Sau/Δ |
| Control Type | grid |
| Data Type | table |
| Source | computed in modal |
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
| Example | — |
| Business Rule | — |
| Related Items | — |


---

## Business Actions

### Action — Open

| Field | Value |
|---|---|
| Action Name | Open |
| Trigger | data-fd-open-sim / tab Thử… |
| Input | parent snapshot |
| Business Logic | Init modal state from snapshot copy; measure; lock size |
| Validation | — |
| Output | Modal Ready |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |


### Action — Close

| Field | Value |
|---|---|
| Action Name | Close |
| Trigger | Đóng / Esc |
| Input | modal state |
| Business Logic | Discard draft; unlock size; focus L1 |
| Validation | — |
| Output | Parent unchanged |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |


### Action — RecalcSim

| Field | Value |
|---|---|
| Action Name | RecalcSim |
| Trigger | slider onChange |
| Input | Sim.utilSlider |
| Business Logic | Recompute impact + KPIs + chart in modal memory |
| Validation | — |
| Output | Updated impact/chart |
| Error | — |
| Permission | role:viewer+ |
| Audit | client:demo-log |




---

## Business Workflow

Open
↓
Copy snapshot from parent (one-way)
↓
Init modal state
↓
Measure content → lock size
↓
Render live
↓
User interacts (modal-only)
↓
Close → drop modal state
↓
Return to parent (no writeback unless Commit defined)

---

## Data Interaction

Parent Position (read)
↓
Open trigger
↓
Modal Snapshot.position (copy)
↓
(User edits only modal fields)
↓
Close
↓
Parent Position unchanged

- Source Field: parent position @ open
- Target Field: modal snapshot
- Rule: deep copy / structured clone semantics
- Timing: on Open only
- Condition: modal not already open

Sim.utilSlider
↓
Sim.impactTable
↓
Sim KPI vals
↓
Sim chart series

- Timing: onChange
- Condition: modal open

### Modal → Main contract

| Trigger | Data truyền | Chiều | Mapping | Refresh Rule | Conflict Rule | Rollback Rule |
|---------|-------------|-------|---------|--------------|---------------|---------------|
| Close | none | Modal→Main | — | Main không refresh bắt buộc | Main thắng nếu user đổi time lúc modal mở (main keeps its state) | Modal draft bị hủy |
| (Future) Commit | sim result DTO | Modal→Main | map DTO→L1 overlay flags | Main refresh derived only | Nếu Main DirtyTime: chặn Commit + ERR_CONFLICT | Commit fail → giữ modal open |

---

## State Management

| State | UI |
|-------|-----|
| Closed | not in DOM / dialog closed |
| Opening | measure |
| Ready | interactive |
| DirtySim | slider moved (B) |
| SizeLocked | R19 |
| Closing | teardown |
| Failed | error strip in live |

---

## Validation Rules

| Layer | Rule |
|-------|------|
| Frontend | slider bounds; tab id exists |
| Cross Field | impact columns numeric |
| Permission | open only if parent action visible |
| Business | sim không ghi sổ cái thật (demo) |

---

## Error Messages

| Trigger | Code | Message | Recovery |
|---------|------|---------|----------|
| Open without parent | ERR_NO_PARENT | Không mở được kiểm chứng | Về L1 rồi mở lại |
| Commit conflict (future) | ERR_CONFLICT | Kỳ L1 đã đổi — áp dụng lại | Đóng / reopen |

---

## Business Rules

1. Modal state ≠ parent state.  
2. Snapshot copy-on-open.  
3. No silent writeback.  
4. Size lock after open.  
5. R26 independence từ `M006-content.md`.

---

## Data Source

Modal memory · snapshot copy · (B) screen.js formulas · (C) parked DOM packs moved into live

---

## Events

onOpen · onTab · onChange(slider) · onClose · onResize(locked=no refit)

---

## CRUD Matrix

| Item | C | R | U | D | Execute |
|------|---|---|---|---|---------|
| Snapshot | ✓(on open) | ✓ | — | ✓(on close) | — |
| Sim draft | ✓ | ✓ | ✓ | ✓ | Recalc |
| Evidence pane | — | ✓ | select | — | Export* |

---

## Dependency Matrix

Open → Snapshot → Render  
Slider → Impact → Chart (B)  
Tab → ActivePane (C)  
Close → Drop all modal deps
