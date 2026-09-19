---
screen_id: SYS106_A
status: implemented
uk_reference: view/cmm/001/a/index.xhtml
uk_archetype: Form Entry (8)
kinjiro_pattern: Mẫu 3 / Form (8)
fn_path: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/106/a/
fn_layout: app-page-layout + app-form-layout
design_md_version: 1
author: agent
date: 2026-08-28
---

# SYS106_A — UK UI Design Specification

## 1. Purpose
**User task:** Xem locale (readonly) và chọn đơn vị tiền mặc định, rồi Lưu.
**Screen role:** main (settings thin)
**In scope UI:** readonly labels + currency combo + Lưu/Hủy
**Out of scope:** i18n pack switching (future)

## 2. UK Classification
| Field | Value |
|-------|-------|
| Primary archetype | Form Entry (8) |
| Kinjiro mẫu | Mẫu 3 |
| UK REF path | view/cmm/001/a/index.xhtml |
| FN layout | app-page-layout + app-form-layout |
| FN extension? | no |

## 3. Region Architecture (ASCII)

```text
ScreenLayout
│
├─ #functions-area  ← app-form-layout #actions
│    [Lưu] [Hủy]
│
└─ #contents-area
     └─ app-page-layout (max-width 560)
          └─ app-form-layout
               ├─ Ngôn ngữ (readonly)
               ├─ Định dạng ngày (readonly)
               ├─ Định dạng tiền (readonly)
               └─ Đơn vị tiền mặc định (combo required)
```

## 4. UK Source Evidence
| # | UK | FN |
|---|-----|-----|
| 1 | #functions-area .proceed | #actions Lưu |
| 2 | ntsFormLabel + text | label + readonly span / combo |

## 5. Function Bar Specification
| Order | Label | Component | VM method |
|-------|-------|-----------|-----------|
| 1 | Lưu | nts-button-link | saveLocale() |
| 2 | Hủy | nts-button | cancelEdit() |

## 6. Content Sections
- Readonly: ngonNgu, dinhDangNgay, dinhDangTien
- Editable: donViTienMacDinh via selectCurrency()

## 7. Component Inventory
| Tag | Count |
|-----|-------|
| nts-form-label | 4 |
| nts-combo-box | 1 |
| nts-button-link / nts-button | 2 |

## 8. Gap Analysis
| # | Current | Target | Severity |
|---|---------|--------|----------|
| 1 | Compliant ✅ | keep | — |
| 2 | uk-app-form-row polish | P3 | optional |

## 9. CSS & Density
- max-width: 560 · align start

## 10. Validation & Feedback
- No error banner currently — OK for thin form

## 11. Navigation
- programId: SYS106A · path sys/106/a

## 12. Exceptions
None

## 13. Acceptance Checklist
- [x] Form + #actions

## 14. Implementation Notes
- Diff: S · Phase 2 priority: low

## Phase 2 closed
- Verified against MD: no mandatory Gap remaining (priority none / Done / optional-or-ADR keep).
- Date: 2026-08-28
