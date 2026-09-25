# FIN009A — Business / Content Spec (Modal)

> State riêng · copy-on-open từ M009 Focus/Position

## Screen Metadata

| Field | Value |
|-------|-------|
| Screen ID | FIN009A |
| Screen Name | Kết quả — Cam kết vay |
| Business Purpose | Trình bày kết luận DSCR/headroom không rời ngữ cảnh màn |
| Permission | viewer+ |

## Item Definition

### FIN009A-001 — Result headline

| Field | Value |
|---|---|
| ID | FIN009A-001 |
| Tên | Kết luận |
| Source | copy M009-014 |
| Example | DSCR còn dư địa 8% — đừng xin hạn mức trước khi thử / đối chiếu |
| Editable | No |
| Control Type | text |

### FIN009A-002 — Result support

| Field | Value |
|---|---|
| ID | FIN009A-002 |
| Source | copy M009-015 + Position summary |
| Editable | No |

### FIN009A-003 — Snapshot.periodId

| Field | Value |
|---|---|
| ID | FIN009A-003 |
| Source | copy M009-002 |
| Editable | No |

## Business Actions

**Open** — trigger result · input snapshot · output Ready  
**Close** — discard · parent unchanged  

## Business Workflow

Open → copy Focus/Position summary → render → Close → drop

## Data Interaction

M009-014 → (Open) → FIN009A-001 (copy) · Timing: onOpen · no writeback

### Modal → Main

| Trigger | Data | Chiều | Mapping | Refresh | Conflict | Rollback |
|---------|------|-------|---------|---------|----------|----------|
| Close | none | A→M009 | — | none | — | drop A |

## State Management

Closed · Ready · SizeLocked

## Validation Rules

Snapshot non-empty else ERR_NO_PARENT

## Error Messages

ERR_NO_PARENT — Không có kết luận — về L1

## Business Rules

Readonly · không sim · R26 độc lập

## Data Source

Snapshot memory

## Events

onOpen · onClose

## CRUD Matrix

| Item | R |
|------|---|
| FIN009A-001..003 | ✓ |

## Dependency Matrix

Open→Snapshot→Render→Close→Drop
