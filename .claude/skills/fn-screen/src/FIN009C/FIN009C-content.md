# FIN009C — Business / Content Spec (Modal)

## Screen Metadata

| Field | Value |
|-------|-------|
| Screen ID | FIN009C |
| Screen Name | Số kiểm chứng — Cam kết vay |
| Business Purpose | Kiểm chứng chuỗi min headroom / covenant detail / nguồn |
| Permission | viewer+ |

## Item Definition

### FIN009C-001 — Evidence.nav

| Field | Value |
|---|---|
| ID | FIN009C-001 |
| Control Type | tab-vertical |
| Source | collectVtableBlocks(parked packs) |
| Editable | select only |

### FIN009C-002 — Evidence.activePane

| Field | Value |
|---|---|
| ID | FIN009C-002 |
| Control Type | panel |
| Source | modal DOM |
| Related Items | FIN009C-001 |

### FIN009C-003 — Series min headroom

| Field | Value |
|---|---|
| ID | FIN009C-003 |
| Control Type | grid |
| Business Meaning | 14%→10%→8% verification |
| Source | parked/demo series |
| Example | matches M009B-010 historical cols (separate copy) |
| Editable | No |

### FIN009C-004 — Snapshot.periodId

| Field | Value |
|---|---|
| ID | FIN009C-004 |
| Source | copy-on-open M009-002 |
| Editable | No |

### FIN009C-005 — Note headroom copy

| Field | Value |
|---|---|
| ID | FIN009C-005 |
| Source | may include M009-016 content when parked into evidence |
| Editable | No |

## Business Actions

Open · SwitchEvidenceTab · Export(optional) · Close

## Business Workflow

Open → attach packs → build vtable → Ready → Switch tab → Close → restore/park packs per runtime

## Data Interaction

FIN009C-001 → FIN009C-002 (Timing: click)  
Parent park DOM → Open → live host (runtime move; **state keys** vẫn thuộc FIN009C)

### Modal → Main

| Trigger | Data | Chiều | Mapping | Refresh | Conflict | Rollback |
|---------|------|-------|---------|---------|----------|----------|
| Close | none | C→M009 | restore park markers | L1 no data change | — | evidence draft filters reset |

## State Management

Closed · Ready · TabChanging · SizeLocked

## Validation Rules

≥1 evidence block else empty state

## Error Messages

ERR_EMPTY_EVIDENCE — Chưa có số kiểm chứng

## Business Rules

Không sửa Position L1 · R21/R25 · độc lập M009

## Copy VN (modal live) — 2026-07-26

| Surface | Copy |
|---------|------|
| Title | Kiểm chứng · số liệu hỗ trợ |
| Tabs | Z-Score · Covenant headroom · (Việc nên xem xét tiếp nếu có pack) |
| KPI cam kết | DSCR · ICR · Nợ/EBITDA · Current ratio |
| Cảnh báo 2 | Lớp cảnh báo 2 — Nợ quá hạn · Khoản vay quá hạn >3 tháng: Không có · 0/4 tổ chức tín dụng |
| Gauge | Đồng hồ Z″ — kỳ {asOf} · Vùng: Cảnh báo |
| CTA đóng | Đóng (toolbar chức năng — không trong live) |

### Text đã xóa / park khỏi live

| Trước | Sau |
|-------|-----|
| Badge `VB-14, độc lập với Z-Score` | Xóa |
| `0/4 TCTD — MAIN-CFO-05` | `0/4 tổ chức tín dụng` |
| Badge `#256 SME · click kỳ…` | Xóa khỏi card-h |
| Khối «Pháp lý ≠ Z-Score» dài (filing) | Park `data-fd-park=explain` (Explain) |

## Data Source

Parked section nodes · snapshot · ECharts hosts in panes

## Events

onOpen · onTab · onClose

## CRUD Matrix

| Item | R | Execute |
|------|---|---------|
| Panes | ✓ | Export* |

## Dependency Matrix

Open→Nav→ActivePane→Close
