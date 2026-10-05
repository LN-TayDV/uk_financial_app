# SCREEN UPGRADE MAP

> Generated: 2026-09-26
> Source of Truth: `.claude/` (LAW.md, uk-design/SKILL.md, investment-architecture/SKILL.md + ARCHITECTURE.md)
> Scope: Existing mock screens → upgraded to reflect defined workflow & capabilities

---

## P0 — Core Workflow / Architecture

| Screen | Current | Action | Main Change | Related Skill | Priority |
|--------|---------|--------|-------------|---------------|----------|
| HOM-001 | Wireframe placeholder only | **REPLACE** | Full decision dashboard per `uk-design/screen/dashboard.md` + `ARCHITECTURE.md §27` | uk-design · dashboard · architecture | P0 |
| PFL-001 | Portfolio list with KPI + table | **UPGRADE** | Add benchmark comparison column, Sharpe, XIRR, CAGR; filter by status; row actions → PFL-002 | investment-architecture §21 · uk-design · table | P0 |
| PFL-002 | 4-tab detail (Overview/Positions/Transactions/Allocation) | **UPGRADE** | Add Performance tab with Returns Matrix (CAGR/XIRR), Risk tab (VaR/Drawdown), Allocation with target vs actual drift; merge PFL-002c/2d content into tabs | investment-architecture §23 · uk-design · table · dashboard | P0 |
| ANL-001 | 4-tab analytics (Performance/Allocation/Risk/Rebalance) | **UPGRADE** | Add Correlation tab, CAPM tab, MPT/Optimization tab; add returns breakdown (CAGR/XIRR/TWR/MWR); risk metrics (Volatility/Drawdown/VaR); benchmark comparison | investment-architecture §20, §28 · uk-design · dashboard | P0 |
| ANL-002 | Rebalance screen (drift + trades) | **KEEP + UPGRADE** | Add scenario preview, fee estimate, tax impact; add "Apply" vs "Simulate" mode | investment-architecture §28 · uk-design · table | P0 |

## P1 — Core Portfolio Functionality

| Screen | Current | Action | Main Change | Related Skill | Priority |
|--------|---------|--------|-------------|---------------|----------|
| SEC-001 | Security search | **KEEP** | Minor: add filter chips | uk-design · inquiry | P1 |
| SEC-002 | Security detail (3 tabs) | **UPGRADE** | Add CAPM tab (Beta/Alpha), add risk metrics tab | investment-architecture §21 | P1 |
| ORD-001 | Order list | **KEEP** | — | uk-design · table | P1 |
| ORD-002 | Order detail | **KEEP** | — | uk-design · table | P1 |
| ACC-001 | Account balance | **KEEP** | — | uk-design · table | P1 |
| ACC-002 | Account detail | **KEEP** | — | uk-design · table | P1 |
| TAX-001 | Tax management | **KEEP** | — | uk-design · table | P1 |
| TAX-002 | Tax report | **KEEP** | — | uk-design · table | P1 |

## P2 — Investment Analytics

| Screen | Current | Action | Main Change | Related Skill | Priority |
|--------|---------|--------|-------------|---------------|----------|
| CAPM | **NEW** | **NEW** | Asset/Benchmark/Risk-free/Beta/Alpha/Expected Return/Period; scatter + regression line | investment-architecture §20 (CAPM) | P2 |
| MPT / Optimization | **NEW** | **NEW** | Expected Return/Covariance Matrix/Constraints/Target Return/Target Risk/Efficient Frontier/Max Sharpe/Selected Portfolio | investment-architecture §20 (MPT, Optimization) | P2 |
| Correlation | **NEW** | **NEW** | Correlation Matrix + Covariance Matrix + Time Period + filtering + interpretation | investment-architecture §20 (Statistics) | P2 |
| Performance Detail | **NEW** (merge into ANL-001) | **NEW** | TWR/MWR/CAGR/XIRR breakdown + benchmark + tracking error + information ratio + attribution | investment-architecture §20 (Performance) | P2 |

## P3 — Advanced Analytics / Optimization

| Screen | Current | Action | Main Change | Related Skill | Priority |
|--------|---------|--------|-------------|---------------|----------|
| Risk Detail | **NEW** (extend ANL-001) | **NEW** | Volatility/Variance/Drawdown/Downside Deviation/VaR by method + stress scenarios | investment-architecture §20 (Risk) | P3 |
| DCF Valuation | Existing (uk-html/13) | **KEEP** | Already complete; keep as-is | uk-design · tab | P3 |
| Risk Metrics | Existing (uk-html/12) | **KEEP** | Already complete; keep as-is | uk-design · tab | P3 |

## P4 — Visual Polish

| Screen | Current | Action | Main Change | Related Skill | Priority |
|--------|---------|--------|-------------|---------------|----------|
| uk-html/01–13 | Pattern library | **KEEP** | These are pattern references, not product screens | uk-design | P4 |
| SET-001 | Settings | **KEEP** | — | uk-design · form | P4 |
| APA/CAS/CFN/DAT/FRM/GOV/SYS/TSX/UID | Legacy screens | **KEEP** (deferred) | Marked ⚠️ in REGISTRY.md; not in scope for this upgrade | — | P4 |

---

## Summary

| Action | Count |
|--------|-------|
| REPLACE | 1 (HOM-001) |
| UPGRADE | 4 (PFL-001, PFL-002, ANL-001, ANL-002) |
| NEW | 4 (CAPM, MPT/Optimization, Correlation, Performance Detail) |
| KEEP | 14+ |
| MERGE | 1 (Performance Detail → ANL-001) |
| **Total screens touched** | **10** |