---
screen_id: DATA103_A
status: implemented
uk_reference: view/cmm/001/a/index.xhtml
uk_archetype: Form Entry (8)
kinjiro_pattern: Mẫu 3 / Form (8)
fn_path: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/data/103/a/
fn_layout: app-page-layout + app-form-layout
design_md_version: 1
author: agent
date: 2026-08-28
---

# DATA103_A — UK UI Design Specification

## 1. Purpose
**User task:** Cấu hình ngưỡng stale / lệch dữ liệu và email cảnh báo; thử gửi email; Lưu / Hủy.
**Screen role:** main (DATA settings)
**In scope UI:** threshold form, test-email command, Lưu/Hủy
**Out of scope:** email server config beyond thresholds

## 2. UK Classification
| Field | Value |
|-------|-------|
| Primary archetype | Form Entry (8) |
| Kinjiro mẫu | Mẫu 3 |
| UK REF path | view/cmm/001/a/index.xhtml (#functions-area + form) |
| FN layout | app-page-layout + app-form-layout |
| FN extension? | no — settings form |

## 3. Region Architecture (ASCII)

```text
ScreenLayout
│
├─ #functions-area  ← app-form-layout #actions
│    [Gửi email thử] [Lưu] [Hủy]
│
└─ #contents-area
     └─ app-page-layout (max-width 720)
          └─ app-form-layout
               ├─ Stale BCTC (ngày) + hint
               ├─ Stale NH (ngày) + hint
               ├─ Stale AR/AP (ngày) + hint
               ├─ Lệch BCTC–NH (%)
               └─ Email cảnh báo
```

## 4. UK Source Evidence
| # | UK region | UK file | UK component | FN | FN component |
|---|-----------|---------|--------------|-----|--------------|
| 1 | #functions-area | cmm/001/a L51–65 | .proceed + secondary | #actions | Lưu + Gửi email thử + Hủy |
| 2 | form rows | cmm/001/a | ntsFormLabel | fields | nts-form-label + number/text |

## 5. Function Bar Specification
| Order | Label | Component | variant | VM method | enabled when | UK analog |
|-------|-------|-----------|---------|-----------|--------------|-----------|
| 1 | Gửi email thử | nts-button | default | sendTestEmail() | !testEmailSending | secondary action |
| 2 | Lưu | nts-button-link | — | saveThresholds() | always | .proceed |
| 3 | Hủy | nts-button | default | cancelEdit() | always | — |

**Criteria in function bar:** none

## 6. Content Sections
### 6.1 Form fields
| Field | Component | VM |
|-------|-----------|-----|
| soNgayStaleBctc | nts-number-editor | vm.form |
| soNgayStaleBank | nts-number-editor | vm.form |
| soNgayStaleArAp | nts-number-editor | vm.form |
| nguongLechTienBctcNh | nts-number-editor | vm.form |
| emailCanhBao | nts-text-editor | vm.form |

Hints under stale fields are body secondary text (OK).

## 7. Component Inventory
| Tag | Count |
|-----|-------|
| nts-form-label | 5 |
| nts-number-editor | 4 |
| nts-text-editor | 1 |
| nts-button | 2 |
| nts-button-link | 1 |

## 8. Gap Analysis — Current vs Target
| # | Current | Target | Severity | Fix |
|---|---------|--------|----------|-----|
| 1 | #actions with 3 commands ✅ | keep | — | — |
| 2 | `.data103-a-field` | `.uk-app-form-row` | P3 | Phase 2 polish |
| 3 | Structure OK | — | — | — |

## 9. CSS & Density
- max-width: 720 · align start
- data103-a-* spacing only

## 10. Validation & Feedback
- errorMessage banner
- testEmailSending disables "Gửi email thử"
- No alert()

## 11. Navigation
- programId: DATA103A · path data/103/a
- Related: DATA101 (channels), DATA001 (readiness) — no inline links required

## 12. Exceptions & ADR
None

## 13. Acceptance Checklist
- [x] Form archetype
- [x] All commands in #actions (including test email)
- [x] app-page + app-form
- [ ] uk-app-form-row polish

## 14. Implementation Notes (for Phase 2)
- Files: optional class rename in index.vue / style.css
- DO NOT touch: data103.a.vm.ts
- Reference pattern: SYS101_A
- Estimated diff: S
- **Phase 2 priority:** low — structure already Done

## Phase 2 closed
- Verified against MD: no mandatory Gap remaining (priority none / Done / optional-or-ADR keep).
- Date: 2026-08-28
