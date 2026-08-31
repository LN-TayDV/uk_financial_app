# Fleet pairing + chrome report

**Rules on disk:** `fn-pair-table-chart-detail.mdc` · `fn-md-chrome-and-form-align.mdc` · `fn-cf001-002-gold.mdc`  
**Gold:** CF-001 / CF-002 — structure không đụng  
**Date:** 2026-08-09 · **Commit:** không (chờ user)

## Done criteria

| Check | Status |
|-------|--------|
| Pairing + chrome rules | ✅ |
| Không còn exclusive table XOR chart (desktop) trên mains có chart | ✅ |
| CF-001/002 không regress | ✅ |
| Purpose notes (`*-purpose`) | ✅ đã xóa fleet |

## Per-screen

| screenId | pair type | removed toggle? | chrome fixed? |
|----------|-----------|-----------------|---------------|
| CF-001 | table‖chart (portfolio) · table‖detail (accounts) | no (gold combo facet) | OK gold |
| CF-002 | chart‖table (forecast) · other facets | no (gold combo) | OK gold |
| CF-003 | table‖chart | no (Hiển thị = series facet) | purpose gone |
| CF-004 | other (Tổng quan hedge ‖ Hợp đồng) | switch→combo | purpose gone |
| CF-101/102/103 | list+modal (SET) | n/a | purpose gone |
| CFO-001 | table‖chart ×2 tabs | **yes** (+ dead VM cleaned) | purpose gone |
| CFO-002 | table‖chart (Z) · other covenant | **yes** (+ dead VM cleaned) | purpose gone |
| CFO-003…006/009 | other (facet/tab, không pair chart) | n/a | purpose gone |
| CFO-007 | table‖chart | **yes** (+ dead VM cleaned) | purpose gone |
| CFO-008 | form‖table (EFN) · table‖chart (Dupont) | **yes** | purpose gone |
| CFO-010 | table‖chart | **yes** (+ dead VM cleaned) | purpose gone |
| CFO-011 | table‖chart | **yes** (history\|exit\|charts → combo facets) | purpose gone |
| CFO-101…104 | SET / facet | n/a (không table↔chart) | purpose gone |
| APAR-001 | table‖chart × facet | **yes** | purpose gone |
| APAR-002 | table‖chart × facet | **yes** | purpose gone |
| APAR-003 | table‖chart | **yes** (+ dead VM cleaned) | purpose gone |
| APAR-101 · DATA-101/102 · FORM-101 · CFO-102/103 | list+modal | n/a | purpose gone |
| DATA-001…006 · FORM/SYS/GOV/HOME | other | n/a | purpose gone |
| CBM-001 | table‖chart (demo) | already pair | out of MVP focus |
| SIIF / R11 | other | skip | skip |

## Residual (không chặn Done)

- Facet combo/tabs giữa **khác job** (CF-004 overview vs contracts; CFO-004 assumptions vs heatmap) — OK A3  
- ADR-FE-07 raw `<table>` — DEFER  
- Một số `*-a-card` border legacy (không MD pane) — soft  
- Switch còn lại = tab/facet SET (sys/form/cfo-101/104…) — **không** exclusive table↔chart  

## Smoke

1. CF-001/002 — layout gold ổn  
2. CFO-001 — grid + chart cùng lúc; extended Dupont sync  
3. CFO-011 — luôn bảng + chart; đổi combo Bảng/Biểu đồ không ẩn một bên  
4. APAR-003 — grid + trend cùng lúc  
