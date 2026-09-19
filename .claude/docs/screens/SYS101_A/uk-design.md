---
screen_id: SYS101_A
status: implemented
uk_pattern: D
uk_reference: view/kdw/006/c (AT Pattern D SoT)
uk_archetype: DETAIL FORM
kinjiro_pattern: Pattern D
fn_path: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/101/a/
fn_layout: app-page-layout + app-form-layout
design_md_version: 2
author: agent
date: 2026-08-29
phase: P1-canonical-ref
---

# SYS101_A — UK UI Design Specification (Pattern D gold)

## 1. Purpose
Nhập/sửa thông tin pháp lý DN + chế độ kế toán → Lưu / Hủy.

## 2. Classification
| Field | Value |
|-------|-------|
| **UK Pattern** | **D DETAIL FORM** |
| AT twin | `view/kdw/006/c` |
| FN layout | page 720 + form |
| Modifiers | M6 required |

## 3. Region ASCII
```text
#functions-area
  .fn-actions--halves
    __main: Lưu(primary) | Hủy
    __support: (empty)
#contents
  app-form-layout
    uk-app-form-row × 7  (label | value-cell)
```

## 4. Gaps closed (P1)
| Was | Now |
|-----|-----|
| `.sys101-a-field` column stack | `.uk-app-form-row` |
| `nts-button-link` Lưu | `nts-button variant="primary"` |
| ACTIONS_NOT_HALVES | `.fn-actions--halves` |

## 5. DoD
- [x] Pattern D · Label\|Input column
- [x] Action 50\|50
- [x] Spacing tokens only
- [x] No VM change
