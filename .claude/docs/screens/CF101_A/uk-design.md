---
screen_id: CF101_A
status: implemented
uk_pattern: B
uk_reference: view/kmk/003/a (AT Pattern B SoT)
uk_archetype: TABLE+DETAIL
kinjiro_pattern: Pattern B
fn_path: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/cf/101/a/
fn_layout: app-page-layout + app-master-detail-layout
design_md_version: 2
author: agent
date: 2026-08-29
phase: P1-canonical-ref
---

# CF101_A — UK UI Design Specification (Pattern B gold)

## 1. Purpose
CRUD liên kết TK ngân hàng: master list trái → form detail phải; kiểm tra kết nối; link CF-01.

## 2. Classification
| Field | Value |
|-------|-------|
| **UK Pattern** | **B TABLE+DETAIL** |
| AT twin | `view/kmk/003/a` |
| FN layout | page 1400 + MD master 360 |
| Modifiers | — |

## 3. Region ASCII
```text
#functions-area
  .fn-actions--halves
    __main: Thêm | Lưu(primary) | Xóa(danger) | Kiểm tra | Hủy
    __support: nts-link → CF001
#contents
  app-master-detail
    #master: nts-t-grid (10-row desk)
    #detail: uk-app-form-row × N
```

## 4. DoD
- [x] Pattern B · reading L→R
- [x] Search/N/A · Table left · Detail right · form-row
- [x] Action 50\|50
- [x] Button semantic
- [x] No CSS hack on buttons
- [ ] Password native input → nts when available (P2 optional)

## 5. P1 seal
Golden Pattern **B** for fleet. Do not regress away from `nts-t-grid` / `fn-actions--halves`.
