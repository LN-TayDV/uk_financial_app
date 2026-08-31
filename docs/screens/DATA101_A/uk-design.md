---
screen_id: DATA101_A
status: implemented
uk_reference: view/cas/001/a/index.xhtml
uk_archetype: Master-Detail (5) + Form (8)
kinjiro_pattern: Mẫu 2
fn_path: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/data/101/a/
fn_layout: app-page-layout + app-master-detail-layout
design_md_version: 1
author: agent
date: 2026-08-28
---

# DATA101_A — UK UI Design Specification

## 1. Purpose
**User task:** Quản lý kênh nạp dữ liệu (list trái → form phải): thêm / sửa / xóa / kiểm tra API / Lưu / Hủy.
**Screen role:** main
**In scope UI:** MD layout, master list, detail form, function bar
**Out of scope:** VM API contracts, channel backend

## 2. UK Classification
| Field | Value |
|-------|-------|
| Primary archetype | Master-Detail (5) |
| Secondary archetype | Form Entry (8) |
| Kinjiro mẫu | **Mẫu 2** |
| UK REF path | view/cas/001/a/index.xhtml (#functions-area L30–46, #content-left L49–79, #content-right L81+) |
| FN content layout | `app-page-layout` → `app-master-detail-layout` |
| FN extension? | no |

## 3. Region Architecture (ASCII)

```text
ScreenLayout
│
├─ #functions-area  ← app-page-layout #actions
│    [Thêm kênh mới] [Kiểm tra kết nối API] [Lưu] [Hủy] [Xóa kênh danger]
│
└─ #contents-area
     └─ app-master-detail-layout (master-width 380)
          ├─ #master-header: "Nguồn đã kết nối"
          ├─ #master: nts-t-grid (target) / nts-grid-list (current)
          └─ #detail: app-form-layout fields OR empty placeholder
```

## 4. UK Source Evidence
| # | UK region | UK file | UK component | FN region | FN component |
|---|-----------|---------|--------------|-----------|--------------|
| 1 | #functions-area | cas/001/a L30–46 | .proceed / danger | #actions | Thêm / Lưu / Hủy / Xóa / Test API |
| 2 | #content-left | cas/001/a L49–79 | ntsGridList 10 rows | #master | nts-t-grid (target) |
| 3 | #content-right | cas/001/a L81+ | ntsFormLabel rows | #detail | form fields |

## 5. Function Bar Specification
| Order | Label | Component | variant | VM method | enabled when |
|-------|-------|-----------|---------|-----------|--------------|
| 1 | Thêm kênh mới | nts-button | default | addNew() | always |
| 2 | Kiểm tra kết nối API | nts-button | default | testConnection() | form open + kenhNap=API + !testing |
| 3 | Lưu | nts-button-link | — | saveChannel() | selected or isNew |
| 4 | Hủy | nts-button | default | cancelEdit() | selected or isNew |
| 5 | Xóa kênh | nts-button | danger | deleteChannel(id) | selectedId |

## 6. Content Sections
### 6.1 Master
- Current: `nts-grid-list` height 220, columns kenhNap / lichNhac / ownerKTT / systems / trangThai
- **Target Phase 2:** `nts-t-grid` + `createTGridOptions` (desk 10-row) — CHECKLIST business catalog
- Selection → editChannel(id)

### 6.2 Detail
- Fields: kenhNap, lichNhac, ownerKTT, allowedSourceSystems (checkboxes), trangThai badge
- Pattern: migrate `.data101-a-field` → `.uk-app-form-row`

## 7. Component Inventory
| Tag | Current | Target |
|-----|---------|--------|
| nts-grid-list | 1 master | → nts-t-grid |
| nts-form-label | 5 | keep |
| nts-combo-box | 1 | keep |
| nts-text-editor | 2 | keep |
| nts-checkbox | N | keep |
| actions buttons | 5 | keep |

## 8. Gap Analysis — Current vs Target
| # | Current | Target | Severity | Fix |
|---|---------|--------|----------|-----|
| 1 | #actions ✅ | keep | — | — |
| 2 | nts-grid-list master | nts-t-grid | **P1** | Phase 2 like CF101 |
| 3 | field class not uk-app-form-row | uk-app-form-row | P3 | polish |
| 4 | Nested app-form-layout without #actions ✅ | keep (commands at page) | — | — |

## 9. CSS & Density
- max-width: 1100 · master-width: 380
- data101-a-* spacing only

## 10. Validation & Feedback
- errorMessage in detail · no alert()

## 11. Navigation
- programId: DATA101A · path data/101/a
- Related: DATA102, DATA103

## 12. Exceptions & ADR
None for grid — must migrate to nts-t-grid

## 13. Acceptance Checklist
- [x] MD + #actions
- [ ] Master = nts-t-grid (Phase 2)
- [ ] uk-app-form-row

## 14. Implementation Notes
- Files Phase 2: index.vue (+ optional style)
- Copy pattern: **CF101_A** (createTGridOptions + watch)
- DO NOT touch: data101.a.vm.ts unless grid selectedId sync needs watch
- Diff: **M**
- Phase 2 priority: **medium**
