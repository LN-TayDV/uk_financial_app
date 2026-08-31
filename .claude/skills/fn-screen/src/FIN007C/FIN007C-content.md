# FIN007C — Business / Content Spec (Modal)

> Parent SPA: `MAIN-APAR-02` (M007) · Modal **Số kiểm chứng**  
> **State / Validation / Workflow / CRUD riêng** — không dùng chung state Main.  
> Depth-5: W1:inventory-ok · W2:modal-independent-state · W3:R5-R17-R18-checked · W4:id-scheme+FIN007C · W5:baseline-consistent

## Screen Metadata

| Field | Value |
|-------|-------|
| Screen ID | FIN007C |
| Screen Name | Số kiểm chứng — MAIN-APAR-02 |
| Business Purpose | Evidence pack · vtable nav‖content |
| Owner | Same track as parent (demo) |
| Permission | role:viewer+ |

---

## Item Definition

### FIN007C-001 — Modal title

| Field | Value |
|---|---|
| ID | FIN007C-001 |
| Tên | Modal title |
| Business Meaning | Số kiểm chứng |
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
| Example | Số kiểm chứng |
| Business Rule | Title thuộc modal state |
| Related Items | — |

### FIN007C-002 — Snapshot.periodId

| Field | Value |
|---|---|
| ID | FIN007C-002 |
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
| Related Items | M007-002 |

### FIN007C-003 — Snapshot.position

| Field | Value |
|---|---|
| ID | FIN007C-003 |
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

### FIN007C-004 — Evidence.vtableNav

| Field | Value |
|---|---|
| ID | FIN007C-004 |
| Tên | Evidence.vtableNav |
| Business Meaning | Danh sách khối kiểm chứng |
| Control Type | tab-vertical |
| Data Type | string[] |
| Source | collectVtableBlocks |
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

### FIN007C-005 — Evidence.activePane

| Field | Value |
|---|---|
| ID | FIN007C-005 |
| Tên | Evidence.activePane |
| Business Meaning | Khối đang xem |
| Control Type | panel |
| Data Type | node |
| Source | modal DOM |
| Validation | none |
| Required | No |
| Default Value | — |
| Editable | select tab |
| ReadOnly | content |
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
| Trigger | data-fd-open-support / tab Số kiểm chứng |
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




### Action — SwitchEvidenceTab

| Field | Value |
|---|---|
| Action Name | SwitchEvidenceTab |
| Trigger | vtable tab click |
| Input | tab id |
| Business Logic | Show pane; do not refit dialog size |
| Validation | — |
| Output | Active pane |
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
5. R26 independence từ `M007-content.md`.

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
