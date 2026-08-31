---
screen_id: SYS103_A
status: implemented
uk_reference: view/cmm/001/a/index.xhtml
uk_archetype: Form Entry (8)
kinjiro_pattern: Mẫu 3 / Form (8)
fn_path: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/sys/103/a/
fn_layout: app-page-layout + app-form-layout
design_md_version: 1
author: agent
date: 2026-08-28
---

# SYS103_A — UK UI Design Specification

## 1. Purpose
**User task:** Chọn tài khoản ngân hàng mặc định hiển thị trên CF-01, rồi Lưu; có thể nhảy sang CF101 để cấu hình đầy đủ.
**Screen role:** main (settings thin)
**In scope UI:** one combo + cross-link + Lưu/Hủy
**Out of scope:** full bank CRUD (belongs CF101)

## 2. UK Classification
| Field | Value |
|-------|-------|
| Primary archetype | Form Entry (8) |
| Secondary | Cross-screen link (ntsLinkButton analog) |
| Kinjiro mẫu | Mẫu 3 |
| UK REF path | view/cmm/001/a/index.xhtml; float-right ntsLinkButton pattern cas/001/a L41–44 |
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
     └─ app-page-layout (max-width 640)
          └─ app-form-layout
               ├─ nts-link-button → CF101_A (body OK — secondary nav)
               ├─ combo: tài khoản mặc định (or empty state + link)
               └─ error banner
```

## 4. UK Source Evidence
| # | UK region | UK file | UK component | FN | FN component |
|---|-----------|---------|--------------|-----|--------------|
| 1 | #functions-area | cmm/001/a | .proceed | #actions | nts-button-link |
| 2 | float-right nav | cas/001/a L41–44 | ntsLinkButton | body link | nts-link-button → CF101 |
| 3 | form row | cmm/001/a | ntsFormLabel | field | combo |

## 5. Function Bar Specification
| Order | Label | Component | VM method | UK analog |
|-------|-------|-----------|-----------|-----------|
| 1 | Lưu | nts-button-link | saveBankDefault() | .proceed |
| 2 | Hủy | nts-button | cancelEdit() | — |

## 6. Content Sections
### 6.1 Form
- Link row: openCf101() — **allowed in body** (secondary nav, not mutation)
- Combo: taiKhoanMacDinh when accountOptions.length > 0
- Empty: hint + link to CF101

## 7. Component Inventory
| Tag | Count | VM |
|-----|-------|-----|
| nts-link-button | 1–2 | openCf101 |
| nts-form-label | 0–1 | — |
| nts-combo-box | 0–1 | selectDefaultAccount |
| nts-button-link / nts-button | 2 | save / cancel |

## 8. Gap Analysis
| # | Current | Target | Severity | Fix |
|---|---------|--------|----------|-----|
| 1 | Structure compliant ✅ | keep | — | — |
| 2 | Field class polish | uk-app-form-row | P3 | optional |

## 9. CSS & Density
- max-width: 640 · align start

## 10. Validation & Feedback
- errorMessage · empty state without accounts

## 11. Navigation
- programId: SYS103A · deep-link CF101_A via openCf101()

## 12. Exceptions
| Exception | Reason |
|-----------|--------|
| Link in body | Secondary navigation — §6.3 pipeline allows |

## 13. Acceptance Checklist
- [x] Form + #actions
- [x] Cross-link justified in body

## 14. Implementation Notes
- Diff: S · Phase 2 priority: low
- DO NOT touch: *.vm.ts

## Phase 2 closed
- Verified against MD: no mandatory Gap remaining (priority none / Done / optional-or-ADR keep).
- Date: 2026-08-28
