# FIN009D — Business / Content Spec (Modal)

## Screen Metadata

| Field | Value |
|-------|-------|
| Screen ID | FIN009D |
| Screen Name | Hướng dẫn — Cam kết vay |
| Business Purpose | Onboarding đọc màn decision |
| Permission | viewer+ |

## Item Definition

### FIN009D-001 — Step list

| Field | Value |
|---|---|
| ID | FIN009D-001 |
| Control Type | list |
| Source | runtime howto template (decision) |
| Example | Đọc câu hỏi → Position → action modal |
| Editable | No |

### FIN009D-002 — Hint

| Field | Value |
|---|---|
| ID | FIN009D-002 |
| Control Type | text |
| Example | Menu trái để đổi màn — hàng nút chỉ việc của màn này |
| Editable | No |

## Business Actions

Open · Close

## Business Workflow

Open → render static howto → Close

## Data Interaction

No field dependencies. No writeback.

### Modal → Main

| Trigger | Data | Chiều | Mapping | Refresh | Conflict | Rollback |
|---------|------|-------|---------|---------|----------|----------|
| Close | none | D→M009 | — | none | — | — |

## State Management

Closed · Ready

## Validation Rules

none

## Error Messages

none

## Business Rules

R5 reminder · R16 language · R26 independent

## Data Source

Static template

## Events

onOpen · onClose

## CRUD Matrix

| Item | R |
|------|---|
| FIN009D-001..002 | ✓ |

## Dependency Matrix

Open→Render→Close
