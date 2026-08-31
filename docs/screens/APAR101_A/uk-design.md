---
screen_id: APAR101_A
status: implemented
uk_reference: view/cas/001/a/index.xhtml
uk_archetype: Master-Detail (5) + Tabbed (10) + Form (8)
kinjiro_pattern: Mẫu 2
fn_path: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/apar/101/a/
fn_layout: app-page-layout + nts-tab-panel + app-master-detail-layout
design_md_version: 1
author: agent
date: 2026-08-28
---

# APAR101_A — UK UI Design Specification

## 1. Purpose
**User task:** Tab hạn mức — CRUD đối tác tín dụng (MD); Tab chuẩn tuổi nợ — xem SSOT readonly.
**Screen role:** main (settings)
**In scope UI:** contextual #actions, MD, aging standard table
**Out of scope:** credit decision engine

## 2. UK Classification
| Field | Value |
|-------|-------|
| Primary archetype | Master-Detail (5) |
| Secondary | Tabbed (10) |
| Kinjiro mẫu | **Mẫu 2** |
| UK REF path | view/cas/001/a |
| FN layout | page + tabs + MD |
| FN extension? | no |

## 3. Region Architecture (ASCII)

```text
ScreenLayout
│
├─ #functions-area  (only when tab=hanMuc)
│    [Thêm] [Import] [Lưu] [Hủy]
│
└─ #contents-area
     └─ nts-tab-panel
          ├─ hanMuc → MD (master grid + detail form)
          └─ chuẩn tuổi nợ → readonly HTML table
```

## 4. Function Bar Specification
| Order | Label | Component | VM | When |
|-------|-------|-----------|-----|------|
| 1 | Thêm đối tác | nts-button | addNew | hanMuc |
| 2 | Import master | nts-button | importMaster | hanMuc |
| 3 | Lưu | nts-button-link | savePartner | form open |
| 4 | Hủy | nts-button | cancelEdit | form open |

## 5. Gap Analysis
| # | Current | Target | Severity |
|---|---------|--------|----------|
| 1 | #actions contextual ✅ | keep | — |
| 2 | Master nts-grid-list | nts-t-grid | **P1** |
| 3 | Native `<input>` + datalist for doiTac | nts-text-editor / combo | **P2** |
| 4 | Aging standard HTML | keep readonly (or grid-list) | P3 |
| 5 | Field classes | uk-app-form-row | P3 |

## 6. Exceptions
| Exception | Reason |
|-----------|--------|
| Readonly aging cutoffs table | SSOT display — HTML OK |

## 7. Acceptance Checklist
- [x] Tabs + MD + #actions
- [ ] Master nts-t-grid
- [ ] No native input for partner

## 8. Implementation Notes
- Diff: **M** · Phase 2: **medium**
- Pattern: CF101_A
