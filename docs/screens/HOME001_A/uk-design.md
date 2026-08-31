---
screen_id: HOME001_A
status: implemented
uk_pattern: F
uk_reference: view/kmf/001/a (AT Pattern F SoT)
uk_archetype: HUB / SETTING PORTAL
kinjiro_pattern: Pattern F
fn_path: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/home/001/a/
fn_layout: app-page-layout + app-dashboard-layout
design_md_version: 2
author: agent
date: 2026-08-29
phase: P1-canonical-ref
---

# HOME001_A — UK UI Design Specification (Pattern F gold)

## 1. Purpose
Hub điều hành: pulse / risk / input packs / plan-vs-actual teaser → navigate modules.

## 2. Classification
| Field | Value |
|-------|-------|
| **UK Pattern** | **F HUB** |
| AT twin | `view/kmf/001/a` (panel-frame + gray + caret) |
| FN layout | dashboard tiles |
| Modifiers | M5 gray/tile headers |

## 3. Region ASCII
```text
#functions-area
  .fn-actions--hub   ← NOT CRUD halves
    __main: kỳ + cert status (meta)
    __support: nts-link GOV-01
#contents
  app-dashboard-layout
    tiles: priorities · pulse · radar · G0 · input hub · plan grid
```

## 4. Justification — no CRUD 50\|50
Hub has no Thêm/Sửa/Xóa/Lưu. Navigation lives in tiles (caret/button) + one support link.
Uses `.fn-actions--hub` (same flex band, hub semantics).

## 5. Gaps closed (P1)
| Was | Now |
|-----|-----|
| `nts-button` Mở GOV-01 | `nts-link-button` |
| Unstructured actions | `.fn-actions--hub` |

## 6. DoD
- [x] Pattern F · dashboard
- [x] Hub action grammar (no false CRUD)
- [x] planVsActual = nts-t-grid
- [x] No VM change
