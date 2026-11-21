# DUPLICATE / OVERLAP REGISTER — P1

> Evidence-based. Each: overlap pair · why it's a duplicate · recommended disposition · evidence.
> Nothing merged/deleted (P1 audit only).
> **2026-11-07 (P4 re-arch):** D-01 / D-02 / D-03 / D-06 đã **ÁP DụNG** (SPEC layout sửa) — xem cốt "Trạng thái" + `evidence/P04-screen-architecture.md`.

| ID | Overlap | Why duplicate / overlap | Recommended | Evidence | Trạng thái |
|---|---|---|---|---|---|
| D-01 | **ACC/001 vs CAS/001** — cash-flow summary/movement metrics | Both expose cash-flow summary + inflow/outflow + export; two SoTs for same metric (violates s4 §13/§14 single-definition) | Merge metric SoT into ONE (CAS = cash, ACC = account-balance view); dedup ALGOs | side-by-side ALGO lists; M-07 | | ✅ **P4 2026-11-07: CAS/001 = SoT cash-metric** — ACC/001 §4.7 + §7 trệ SoT sang CAS, giữ movement drill-down + breach. ⚠️ `safetyThreshold` owner = business call → user/domain owner |
| D-02 | **DAT/200–202 vs DAT/001/002/004/006** — dataset/quality/refresh detail vs main screens | 3 new "Detail" specs declare `Parent: DAT-001/002` — likely tabs/sub-views, not stand-alone screens | Merge as tabs under parent, keep one screen group | `grep Purpose DAT/2xx`; M-04 | | ✅ **P4 2026-11-07: 3 màn → tab/sub-view** của DAT-001/002 (entry chuẩn = click trong parent; deep-link cũ giữ dự phòng). File SPEC **không xoá**; M-04 → owner P4 |
| D-03 | **TSX/001 vs TSX/002** — multi-period matrix vs variance heatmap | Both = period comparison; TSX-002 "Variance Analysis" + TSX-002b "Variance Heatmap" overlaps TSX-001 matrix+chart | Review as one "Period Comparison Workspace" with tabs | LAYOUT §2.2; F-B-02 | | ✅ **P4 2026-11-07: 1 workspace (TSX/001), 3 tab** — overview / matrix (TSX-002a) / variance (TSX-002b); bộ lọc dải kỳ dùng chung |
| D-04 | **CFN/101 vs CFN/102 vs FRM/101/102** — WACC config vs valuation assumptions vs formula builder | 4 "configuration/workbench" screens all edit formula/assumption params; risk of 3 places changing same WACC/terminal inputs | Keep ONE formula-config SoT (FRM = registry owner, s4 §25); CFN-1xx/FRM-1xx reference it | `ls CFN/1xx, FRM/1xx` + s4 §25 | | 🔖 **DEFERRED → P5** (D-04 đã re-scoped: CFN/102 = *Covenant* không phải *valuation assumptions* → row này stale; M-13 chưa re-derive; authority SPEC-vs-ALGO cần domain sign-off) |
| D-05 | **ANL/001 Risk tab vs ANL/002 Rebalance vs CAS/003 Stress** | Risk metrics surface in 3 places (ANL-001 "Risk tab", ANL-002 rebalance, CAS-003 liquidity stress test) | Centralize risk analytics SoT (ANL owns), CAS/ANL-002 consume | ALGO names: ANL-001-003 get-risk-metrics; M-06 | | OPEN — owner P5/P9 (ANL-001 tab work ở P9) |
| D-06 | **HOM/001 dashboard vs PFL/001 overview** | Both aggregate portfolio KPIs for a landing view | HOM = decision hub (nav), PFL-001 = portfolio-domain KPI; clarify split or merge | LAYOUT §6.1-1; s4 §27 (HOM aggregates, doesn't define) | | ✅ **P4 2026-11-07 (M-05): ranh giới chốt** — HOM = nav hub, **không định nghĩa** metric; PFL-001 = SoT KPI danh mục, **SDL-A/T1 → PATTERN-004 dashboard** (rejected alt: giữ master-list, ghi trong SPEC) |
| D-07 | **uk-html wireframes (13) vs SPEC `a/*.html` stubs (79)** | Two wireframe generations coexist; `uk-html/` = legacy read-only, SPEC `a/*.html` = current | Treat `uk-html/` as reference-only archive; SPEC stubs are the live wire SoT | `ls uk-html/` = 13; MATRIX step-5 | | OPEN — ngoài scope P4 |
| D-08 | **SEC/002 price chart (b) vs TSX time-series** | Security price chart vs TSX multi-period time-series both render chart+series | Keep SEC=instrument-level, TSX=portfolio/account-level; document boundary to avoid 2 chart SoTs | LAYOUT §2.1/2.2 | | OPEN — ngoài scope P4 |

## Not duplicates (cleared after check)
- `ORD/002 (a,b)` vs `PFL/002d Transactions` — order lifecycle vs transaction history; distinct (M-01 aside).
- `SET/001–004` — genuinely distinct config domains (profile/notifications/security/integration).
