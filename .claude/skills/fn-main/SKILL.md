---
name: fn-main
description: >-
  /fn-main — Main analysis screens. Page max-width 1400, compact metric cards
  (2 lines), app-metric-strip + app-metric-card, table‖chart pair (no XOR).
  Use for /fn-main, apar/*, cfo Main, cf/001–004 KPI density.
---

# `/fn-main` — Main analysis layout (Lane C)

Read `.claude/LAW.md` first. Do not load FINAL-UI-CONSTITUTION / archive 15 mdc / financial-ui constitution 01–13 unless a step names ONE file.

## Trigger

`/fn-main` · `/fn-main apar/002` · NL: «KPI card cao», «max-width 2400», «table chart»

## SoT rules

| Topic | Source |
|-------|--------|
| Pairing | LAW.md — table ‖ chart always; no toggle XOR |
| Gold | LAW.md desk spine |
| Metric card | `AppMetricCard` + `app-layout-patterns.scss` `.app-metric-card` |
| Width | Main analysis `:max-width="1400"` (not 2400) |

## Checklist

1. **Width** — `app-page-layout` `:max-width="1400"` on Main analysis (apar/*, cfo Main, cf/001–003; CF-004 may stay narrower).  
2. **KPI** — `app-metric-strip-layout` + `app-metric-card`; not meta-row for decision KPIs.  
3. **Card height** — SoT compact: padding ~6–10px, no min-height ≥56/72; label+value only (no empty delta).  
4. **Nowrap** label/value when space allows.  
5. **Desk** — table‖chart in frame; no half-empty right from 2400.  
6. Encoding — no broken quotes/`—`/mojibake that 500 Vite (see recent APAR/CFO fixes).

## Workflow

1. Resolve Main screens (not SET MD unless user said both).  
2. Apply checklist; rebuild `vite:common` if SoT SCSS changed.  
3. Validate `.claude/fn-run/VALIDATE.md` § Main (APAR-002 style).  
4. Report + no commit unless asked.

## Priority order when fleet

`apar/001–003` → `cfo/001–011` → `cf/001–003` → remaining Main.
