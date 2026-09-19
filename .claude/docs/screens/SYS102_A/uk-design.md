---
screen_id: SYS102_A
status: implemented
uk_reference: view/cmm/001/a/index.xhtml
uk_archetype: Form Entry (8) + period matrix
kinjiro_pattern: Mẫu 3 / Form (8)
fn_path: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/102/a/
fn_layout: app-page-layout + app-form-layout
design_md_version: 1
author: agent
date: 2026-08-28
---

# SYS102_A — UK UI Design Specification

## 1. Purpose
**User task:** Cập nhật lộ trình thuế suất TNDN theo năm và meta VAT, rồi Lưu.
**Screen role:** main (settings)
**In scope UI:** year tax rate strip, VAT meta form, function bar
**Out of scope:** tax calculation engine, API

## 2. UK Classification
| Field | Value |
|-------|-------|
| Primary archetype | Form Entry (8) |
| Secondary archetype | Compact period matrix (FN) |
| Kinjiro mẫu | Mẫu 3 |
| UK REF path | view/cmm/001/a/index.xhtml (#functions-area + form) |
| FN content layout | `app-page-layout` + tax strip + `app-form-layout` |
| FN extension? | yes — multi-year rate strip (no COM KPI wall analog) |

## 3. Region Architecture (ASCII)

```text
ScreenLayout
│
├─ #functions-area  ← app-form-layout #actions
│    [Lưu] [Hủy]
│
└─ #contents-area
     └─ app-page-layout (max-width 900)
          ├─ section title: Lộ trình thuế suất TNDN
          ├─ tax year strip (HTML table OR nts-t-grid 1-row)
          │    └─ nts-number-editor per editable year
          └─ app-form-layout
               ├─ Phương pháp VAT (combo)
               └─ Kỳ kê khai VAT (combo)
```

## 4. UK Source Evidence
| # | UK region | UK file | UK component | FN region | FN component |
|---|-----------|---------|--------------|-----------|--------------|
| 1 | #functions-area | cmm/001/a L51–65 | .proceed | #actions | nts-button-link "Lưu" |
| 2 | form rows | cmm/001/a | ntsFormLabel | VAT form | nts-form-label + combo |
| 3 | — | — | — | tax strip | HTML table (exception §12) |

## 5. Function Bar Specification
| Order | Label | Component | VM method | UK analog |
|-------|-------|-----------|-----------|-----------|
| 1 | Lưu | nts-button-link | saveTaxModel() | .proceed |
| 2 | Hủy | nts-button | cancelEdit() | — |

## 6. Content Sections
### 6.1 Tax year strip
- Current: HTML `<table>` with year headers + number editors
- Target Phase 2: keep HTML table **or** single-row `nts-t-grid` if density fits — prefer keep table (horizontal years) with ADR
- Readonly years: badge "Đã chốt" + plain text

### 6.2 VAT meta
- `app-form-layout` with phuongPhapVAT, kyKeKhaiVAT combos

## 7. Component Inventory
| Tag | Count | VM binding |
|-----|-------|------------|
| nts-number-editor | N years | updateTaxRate(year, v) |
| nts-combo-box | 2 | phuongPhapVAT, kyKeKhaiVAT |
| nts-form-label | 2 | — |
| nts-button-link / nts-button | 2 | save / cancel |

## 8. Gap Analysis — Current vs Target
| # | Current | Target | Severity | Fix |
|---|---------|--------|----------|-----|
| 1 | #actions ✅ | keep | — | — |
| 2 | Section `<h3>` in body | OK (section title, not screen title) | P3 | optional panel head |
| 3 | HTML tax strip | keep with ADR | P2 documented | §12 |
| 4 | Field classes not uk-app-form-row | polish | P3 | Phase 2 |

## 9. CSS & Density
- max-width: 900 (year strip wider than form-only)
- Spacing: sys102-a-*

## 10. Validation & Feedback
- errorMessage banner · readonly years not editable

## 11. Navigation
- programId: SYS102A · path sys/102/a

## 12. Exceptions & ADR
| Exception | Reason | Approved by |
|-----------|--------|-------------|
| HTML table for TNDN year strip | Horizontal year columns denser than vertical grid | ADR-FE-07 defer — keep |

## 13. Acceptance Checklist
- [x] Form archetype + #actions
- [x] Exception documented for tax table
- [ ] uk-app-form-row polish

## 14. Implementation Notes
- Files: optional polish only
- DO NOT touch: *.vm.ts
- Diff size: S
- **Phase 2 priority:** low

## Phase 2 closed
- Verified against MD: no mandatory Gap remaining (priority none / Done / optional-or-ADR keep).
- Date: 2026-08-28
