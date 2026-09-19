# 13 — Domain Architecture

## Current-state architecture (as found, read-only)

```mermaid
flowchart TB
    subgraph Source["Source of truth (offline)"]
        XLSX["Pro Excel Financial Modeling -\nCompany Business Model (CBM).xlsx\n63 sheets, 75,322 formula cells"]
    end

    subgraph Extraction["One-time extraction (build-time, not runtime)"]
        WAVE3["catalog.wave3.json\n(38 sheets, row/cell dump)"]
        WAVE9["assumptions.bundle.json\n(180 input cells, 18 live)"]
        WAVE10["charts.wave10.json\n(21 chart definitions)"]
        PILOT["pilot.bundle.json\n(P&L/CF/BS/valuation snapshot)"]
    end

    subgraph Frontend["Frontend — uk.fn/fn.web (Vue)"]
        subgraph CBM["CBM module (8 screens)"]
            CBM000["cbm/000/a hub"]
            CBM002["cbm/002/a Demand & Revenue\n(static)"]
            CBM003["cbm/003/a Cost structure\n(static)"]
            CBM004["cbm/004/a Capital & WC\n(static)"]
            CBM005["cbm/005/a Valuation & Ratios\n(static)"]
            CBM006["cbm/006/a Staff & Trip\n(static)"]
            CBM001["cbm/001/a P&L/CF/BS (LIVE)\ncbm-pilot-engine.ts DAG\n18 live drivers, parityReport()"]
            CBM101["cbm/101/a Assumptions (SET)\n180 cells, 18 editable"]
        end
        subgraph FUNCMOD["Formula Registry (72-screen app's own)"]
            FUNC001["func/001/a\nFinancial Formula Calculator\n519 formulas, 23 categories"]
        end
        subgraph CFOMOD["CFO module"]
            CFO001["cfo/001/a DuPont ROE"]
            CFO003["cfo/003/a Capital budgeting (DCF/Monte Carlo)"]
            CFO011["cfo/011/a Fundraising & cap table\n(build-up rate — presentational)"]
        end
        subgraph APARMOD["APAR module"]
            APAR["apar/001-003 DSO/DIO/DPO + CCC"]
        end
    end

    subgraph Backend["Backend — uk.fn/fn.ctx (Python)"]
        FORMULACAT["FormulaCatalog\n(#1-519 SSOT)"]
        RATIOSPY["native/ratios.py, capital.py,\nvaluation.py, credit.py ..."]
        EVALAPI["ctx/func/formula/evaluate\n(REST, live-computable)"]
        CBMBACK["func/ws/cbm/cbm_web_service.py\n(router only — NO func.dom.cbm\ndomain package exists)"]
    end

    XLSX -->|"openpyxl extraction\n(build-time script, not in this repo)"| WAVE3
    XLSX --> WAVE9
    XLSX --> WAVE10
    XLSX --> PILOT

    WAVE3 --> CBM002 & CBM003 & CBM004 & CBM005 & CBM006
    WAVE9 --> CBM101
    WAVE9 -.->|liveInputPatchFromAssumptions| CBM001
    WAVE10 --> CBM002 & CBM003 & CBM004 & CBM005 & CBM006 & CBM001
    PILOT --> CBM001

    CBM101 -->|"edit 18 live drivers"| CBM001

    CBMBACK -.->|"serves static JSON only\n(no compute)"| CBM000 & CBM002

    FORMULACAT --> RATIOSPY --> EVALAPI
    EVALAPI -.->|"HOME001_A calls this today"| Frontend

    CBM005 -.->|"GAP #17: no live connection —\nshows frozen copy of the same\n6 ratios FUNC001_A already serves"| FUNC001
    CBM101 -.->|"GAP #16: no connection —\nbuild-up rate table sits unused here"| CFO011

    style CBMBACK fill:#faa,stroke:#900
    style CBM005 fill:#ffd
    style CBM101 fill:#ffd
    style CFO011 fill:#ffd
```

## Layer-by-layer read

1. **Source layer** — a single static `.xlsx` file, not a live system. It is the only place any of
   this workbook's "ground truth" numbers exist.
2. **Extraction layer** — 4 checked-in JSON bundles, produced by a one-time (build-time) extraction
   pass. Not regenerated automatically; if the source `.xlsx` changes, someone must re-run whatever
   script produced these bundles (not present in this repo scope, not audited here).
3. **Frontend layer** — the CBM module renders the bundles. Only `cbm/001/a` recomputes anything
   client-side (a hand-written TypeScript DAG interpreter, `cbm-pilot-engine.ts`, mirroring a subset
   of the Excel formula graph documented in `03_FORMULA_REGISTRY.md`/`09_DEPENDENCY_GRAPH.md`). The
   other 5 desk screens are pure display of frozen JSON.
4. **Backend layer** — **CBM has no backend domain package** (`func.dom.cbm` does not exist per
   `BACKEND_CAPABILITY_INVENTORY.md`); `func/ws/cbm/cbm_web_service.py` is router-only. This is
   architecturally different from `func/001/a`, whose 519 formulas are backed by a real Python
   domain layer (`func/dom/formula/*`) exposed over a REST evaluate endpoint that `HOME001_A`
   already calls in production. **CBM is frontend-only; the Formula Registry is full-stack.**
5. **Duplication risk (marked in yellow above)** — `cbm/005/a` shows its own frozen copy of ratios
   that are already canonical, backend-computable formulas in `FUNC001_A`; `cbm/101/a` holds a
   fully-extracted build-up discount-rate table that has no connection to `cfo/011/a`, the screen
   whose own capability description already claims "build-up cost-of-capital."

## Recommended target-state shape (documentation only — no code changed by this audit)

The lowest-risk architectural move implied by everything above is **not** to build new
infrastructure, but to **connect what already exists**:

```mermaid
flowchart LR
    CBM005["cbm/005/a ratios"] -.->|LINK| EVALAPI["evaluate API\n(#11,12,14,16,18,22,25)"]
    CBM101["cbm/101/a build-up table"] -.->|LINK| CFO011["cfo/011/a"]
    CBM001["cbm/001/a DAG engine"] -->|extend| WAVE13["Wave 13: remaining STAFF depts\n+ multi-year CF/BS"]
```

This keeps the workbook-derived CBM module as the presentation layer for this specific Excel file's
scenario, while routing anything that is a genuinely reusable corporate-finance calculation (ratios,
NPV, build-up rate, dilution math) through the app's single Formula Registry — avoiding a second,
parallel formula implementation that could silently drift from the canonical one over time.
