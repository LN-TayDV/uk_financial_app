# SPA Phase D — Data & table status

> **Date:** 2026-08-29  
> **Gate:** `ACK_PHASE_D: true`

## Audit (code)

| Finding | Action |
|---------|--------|
| Product mock catalogs small (≈5–20 rows); no Network wall-clock in this wave | Documented; BE page APIs still TODO in VMs |
| MD desks use `maxRows` without paging → rows beyond desk hard to reach | **Paging** on Pattern B MD masters |
| Pattern A/B chart candidates mostly ADR KEEP (CF004/CFO008/CFO011) | Keep; **DATA005 → modal** |
| Pattern J/F/I charts (APAR*, CF001, CF003, CBM…) | Keep inline; **deferUntilVisible** on long APAR pages |
| HTML matrices (DATA002, SYS104, CF003) | ADR keep — not forced to t-grid |

## Delivered

### Shared

- `tgridPaging(pageSize)` + `createTGridOptions` SoT in `create-tgrid-options.ts`
- `NtsChart` prop `deferUntilVisible`
- `<table-chart-modal>` + register `app-shell-dialog`

### Pagination (client `FEATURE.PAGING`)

CF101, CF102, CF103, DATA101, DATA102 (×2), CFO102, CFO103, FORM101, APAR101 — desk height includes `PAGE_HEIGHT`.

### Chart on demand

- **DATA005_A:** metrics inline; chart via **[Biểu đồ]** → modal
- **APAR001 / APAR002 / DATA005(hist):** `defer-until-visible` where charts remain inline (APAR) or were deferred before modal move

### Caps

- APAR001 aging grid `:rows` capped at **16** (was unbounded `filteredRows.length`)

## Rebuild

```text
npm run vite:common
npm run uk -- build data --force   # DATA005
# + rebuild touched MD modules as needed
```

## Out of scope

- Server-side pagination (BE not ready)
- Virtualization everywhere
- Converting CF004 / CFO008 / CFO011 (ADR KEEP)
