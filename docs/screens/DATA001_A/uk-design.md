---
screen_id: DATA001_A
status: implemented
uk_reference: view/cps/018/a/index.xhtml
uk_archetype: Hub / Data Readiness (FN) + Tabbed (10)
kinjiro_pattern: Mẫu 1 (hub analog) — FN extension matrix
fn_path: uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/data/001/a/
fn_layout: app-page-layout + nts-tab-panel
design_md_version: 1
author: agent
date: 2026-08-28
---

# DATA001_A — UK UI Design Specification

## 1. Purpose
**User task:** Xem sẵn sàng dữ liệu (pack × nguồn), làm mới / nạp nguồn / publish / chốt số kỳ.
**Screen role:** main (DATA hub)
**In scope UI:** criteria, matrix, todos, history tab, function bar
**Out of scope:** pack validation engine

## 2. UK Classification
| Field | Value |
|-------|-------|
| Primary archetype | Hub Landing (7) analog |
| Secondary | Tabbed (10) |
| Kinjiro mẫu | Mẫu 1 (navigation hub) |
| UK REF path | view/cps/018/a — contents panels + redirect (no Save); criteria pattern from inquiry screens |
| FN layout | `app-page-layout` |
| FN extension? | **yes** — Pack×Source readiness matrix (no COM KPI wall) |

## 3. Region Architecture (ASCII)

```text
ScreenLayout
│
├─ #functions-area  ← #actions (TARGET: criteria + all commands here)
│    [Kỳ combo] [badges] | [Làm mới] [Nạp…]×4 [Tải mẫu] [Publish] [Chốt số primary]
│
└─ #contents-area
     ├─ summary line
     ├─ ui-notification (gap)
     └─ nts-tab-panel horizontal
          ├─ current: matrix Pack×Nguồn + todo links
          └─ history: nts-grid-list 10 quý
```

## 4. UK Source Evidence
| # | UK | FN |
|---|-----|-----|
| 1 | cps/018 contents-only hub | matrix + redirect buttons (nav) |
| 2 | #functions-area on CRUD screens | publish/cert commands |
| 3 | ntsGridList | history grid |

## 5. Function Bar Specification
| Order | Label | Component | VM | Notes |
|-------|-------|-----------|-----|-------|
| C1 | Kỳ phân tích | nts-combo-box | kyPhanTich | **move from #header** |
| C2 | badges regime/cert | span | — | move from #header |
| 1 | Làm mới ma trận | nts-button | refreshMatrix() | |
| 2–5 | Nạp BCTC/NH/Công nợ/Drivers | nts-button | goToSource(*) | nav |
| 6 | Nạp lịch sử bulk | nts-button | goToSource(DATA006) | |
| 7 | Tải bộ mẫu | nts-button | downloadSamples() | |
| 8 | Publish nháp tổng | nts-button-link | publishDraft() | |
| 9 | Chốt số kỳ | nts-button primary | confirmAndCloseCert() | disabled if blocking |

## 6. Content Sections
### 6.1 Matrix (FN extension)
- Keep custom matrix cells + nts-link-button — **not** nts-t-grid (domain wall)
### 6.2 History tab
- nts-grid-list 10 rows — OK for readonly history **or** nts-t-grid Phase 2 optional

## 7. Component Inventory
| Tag | Notes |
|-----|-------|
| nts-tab-panel | ✅ |
| nts-link-button | matrix + todos |
| nts-grid-list | history |
| custom matrix | FN extension ADR |

## 8. Gap Analysis
| # | Current | Target | Severity | Fix |
|---|---------|--------|----------|-----|
| 1 | Criteria in `#header` | `#actions` | **P0** | move Kỳ + badges |
| 2 | Commands already in #actions ✅ | keep | — | — |
| 3 | Matrix custom | keep FN extension | — | §12 |
| 4 | history nts-grid-list | optional t-grid | P3 | |

## 9. CSS & Density
- max-width: 1200

## 10. Validation & Feedback
- ui-notification gap · cert disabled when hasBlockingCell

## 11. Navigation
- DATA002–006, publish/cert flow

## 12. Exceptions & ADR
| Exception | Reason |
|-----------|--------|
| Custom Pack×Source matrix | Product domain — documented FN extension |
| Criteria was in #header | Move to #actions Phase 2 |

## 13. Acceptance Checklist
- [ ] Criteria in #actions only
- [x] Tabs = nts-tab-panel
- [x] Matrix FN extension documented

## 14. Implementation Notes
- Diff: **S** (move header → actions)
- Phase 2 priority: **high** (P0 criteria)
- DO NOT rewrite matrix as generic grid
