# Screen type map (SoI · primary S*)

> One primary type per path. Secondary in notes. Sync with `SCREEN-ROLE-MAP` + `UK-FLEET-INVENTORY`.  
> S1 Decision · S2 Analytical · S3 Operational · S4 Exploration · S5 Entry · S6 Detail · S7 Comparison · S8 Scenario · S9 Workflow · S10 Report · S11 Config · S12 Search/Selection

| Path | Role | Primary S | Density | Pattern | Confidence | Notes |
|------|------|-----------|---------|---------|------------|-------|
| home/001 | main | S1 | D1 | decision + hub | med | ADR-FE-06; hub CTA |
| data/001 | main | S3 | D3 | operational | high | Data readiness hub |
| data/002 | main | S5 | D4 | financial-table | high | BCTC by period |
| data/003 | main | S4 | D4 | financial-table | high | Cash & bank |
| data/004 | main | S4 | D4 | financial-table | high | AR/AP open |
| data/005 | main | S5 | D3 | entry + table | high | Forecast drivers |
| data/006 | main | S5 | D4 | entry + table | high | Bulk multi-period |
| data/101 | set-modal | S11 | D3 | config | high | Demoted menu |
| data/102 | set-modal | S11 | D3 | config | high | Demoted menu |
| data/103 | set-modal | S11 | D3 | config | high | Demoted menu |
| gov/001 | main | S9 | D3 | workflow | high | Governance |
| cfo/001 | main | S1 | D2 | decision | high | ROE / Dupont |
| cfo/002 | main | S1 | D2 | decision | high | Z-Score / covenant |
| cfo/003 | main | S1 | D2 | decision + scenario | high | NPV/IRR |
| cfo/004 | main | S8 | D2 | scenario | high | What-if WC |
| cfo/005 | main | S1 | D2 | decision | med | |
| cfo/006 | main | S1 | D2 | decision | med | |
| cfo/007 | main | S1 | D2 | decision | med | |
| cfo/008 | main | S1 | D2 | decision | med | |
| cfo/009 | main | S6 | D3 | financial-detail | med | |
| cfo/010 | main | S1 | D2 | decision | med | |
| cfo/011 | main | S1 | D2 | decision | med | chartFocus; was museum |
| cfo/101 | set-modal | S11 | D3 | config | high | Demoted |
| cfo/102 | set-modal | S11 | D3 | config | high | Demoted |
| cfo/103 | set-modal | S11 | D3 | config | high | Demoted |
| cfo/104 | set-modal / chrome | S11 | D3 | config | high | Demoted |
| cf/001 | main | S6 | D3–D4 | detail + search-selection | high | Vị thế; chart progressive; no entity tabs |
| cf/002 | main | S1 | D2 | decision + scenario | high | **Gold** |
| cf/003 | main | S10 | D4 | financial-table | high | ADR-FE-07; chart via switch |
| cf/004 | main | S1 | D2 | decision | high | FX risk family |
| cf/101 | set-modal | S11 | D3 | config | high | → cf/001 |
| cf/102 | set-modal | S11 | D3 | config | high | → cf/002 |
| cf/103 | set-modal | S11 | D3 | config | high | → cf/004; KEEP in CF group |
| apar/001 | main | S1 | D2 | decision + table | high | Aging / DSO |
| apar/002 | main | S1 | D2 | decision + table | high | AP schedule / DPO |
| apar/003 | main | S4 | D3 | financial-table | med | |
| apar/101 | set-modal | S11 | D3 | config | high | Demoted |
| form/001 | main | S12 | D4 | search-selection | high | Formula library |
| form/002 | tab-of / modal | S5 | D3 | entry | high | Editor; demoted menu |
| form/101 | main / tab | S4 | D3 | — | med | |
| form/102 | set-modal | S11 | D3 | config | high | Sandbox; demoted |
| sys/101 | main | S11 | D3 | config | med | |
| sys/102 | main | S11 | D3 | config | med | |
| sys/103 | set-modal | S11 | D3 | config | high | Demoted / merge CF-01 |
| sys/104 | main | S11 | D3 | config | med | |
| sys/105 | main | S11 | D3 | config | med | |
| sys/106 | main | S11 | D3 | config | med | |
| func/001 | chrome tool | S4 | D3 | — | high | Fill-width; → FORM-01 |

## Redesign priority (from constitution §49)

| Priority | Paths | Issue |
|----------|-------|-------|
| P0 IA | — | Fleet purpose waves done; no open P0 |
| P1 hierarchy | home/001 | ADR-FE-06 dual strip |
| P1 | cfo/001–002, apar/001–002, cf/001 | Museum candidates — verify tab-switch OK |
| P2 | cfo/011 | chartFocus applied; re-lint |
| P3 | polish | After IA |

## Recommended layout deltas (not identical screens)

- **S1 decision:** alert + ≤3 KPI + 1 chart + drill — pattern `decision-dashboard`
- **S4/S5/S10 table-first:** filter → toolbar → full-width grid — **not** KPI wall
- **S6+N entities:** fixed view modes + ranking grid (cf/001), never N tabs
- **S11 set-modal:** compact form; deep-link from Main
- **S12:** master-detail search (form/001)

Full path count: **48** (inventory). Type assignment confidence: high for pilots/SET; med for thin CFO 005–010.
