---
screen_id: SYS104_A
status: implemented
uk_pattern: K
uk_reference: cas/001 auth_table analog (COM/AT permission matrix)
uk_archetype: MATRIX
kinjiro_pattern: Pattern K
fn_path: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/104/a/
fn_layout: app-page-layout + HTML matrix
design_md_version: 2
author: agent
date: 2026-08-29
phase: P1-canonical-ref
---

# SYS104_A — UK UI Design Specification (Pattern K gold)

## 1. Purpose
Gán mức quyền module × role trong ma trận; Lưu / Hủy / Khôi phục mặc định.

## 2. Classification
| Field | Value |
|-------|-------|
| **UK Pattern** | **K MATRIX** |
| FN layout | page 1000 + gray panel head |
| Modifiers | M5 panel gray header |

## 3. Region ASCII
```text
#functions-area
  .fn-actions--halves
    __main: Lưu(primary) | Hủy | Khôi phục mặc định
#contents
  panel (gray head)
    HTML table module × roles
      cell = nts-combo-box
```

## 4. ADR — HTML table (not nts-t-grid)
Editable permission matrix needs combo-per-cell density matching UK auth_table.
CHECKLIST allows matrix exception. **Do not force t-grid.**

## 5. Gaps closed (P1)
| Was | Now |
|-----|-----|
| `nts-button-link` Lưu | `nts-button primary` |
| ACTIONS_NOT_HALVES | `.fn-actions--halves` |

## 6. DoD
- [x] Pattern K · matrix ADR
- [x] Action 50\|50 · primary Save
- [x] No VM change
