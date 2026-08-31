# WEB INFORMATION ARCHITECTURE — CBM (research proposal)

> Derived from workbook structure — **not** a copy of Excel tabs.  
> Implementation frozen until `WORKBOOK_COVERAGE_REPORT.md` gates clear.

## Decision binding

- **Decision:** Company operating model → statements → valuation / runway (CBM training model as reference engine).
- **UI lane:** `uk.fn` fleet `cbm/000`–`006` + `cbm/101` (existing). Extend; do not invent parallel SPA.

## Proposed IA (maps to Excel intelligence)

```text
CBM WEB
├── 00 Hub (cbm/000) ← TOC / fleet nav
├── 01 Overview & live statements (cbm/001)
│     P&L · CF · BS · cash curve · invest vs no-invest
├── 02 Demand & Revenue (cbm/002)
│     Forecast · streams · seasonality · S&M productivity charts
├── 03 Cost structure (cbm/003)
│     COGS/margin · DEV/COSM/OPEX · inventory margin charts
├── 04 Capital & WC (cbm/004)
│     CAPEX · depreciation · AR/Inv/AP · WC charts
├── 05 Valuation & ratios (cbm/005)
│     CAP RATE · NPV · ownership · statement ratios
├── 06 Staff & trip (cbm/006)
│     FTE by dept · payroll cost · trip plan
└── 07 SET assumptions (cbm/101)
      Defaults from Excel · override · reset · feeds engine
```

## Interaction law

```text
USER_INPUT / DEFAULT (SET + desk editors)
        ↓
packages/cbm-model (+ pilot/assumptions bundles)
        ↓
CALCULATED tables (read-only)
        ↓
CHART series from *_CHARTDAT semantics (not hardcoded)
```

## Non-goals

- Pixel-clone every Excel sheet as a grid page.
- Port teaching appendices (`Chapter *`).
- Use Excel as runtime calculator in the browser.
