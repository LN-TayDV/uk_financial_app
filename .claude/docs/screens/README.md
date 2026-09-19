# FN Screen Design Index

Per-screen UK UI specs: `docs/screens/{SCREEN_ID}/uk-design.md`

**Pipeline:** [UK_SCREEN_DESIGN_PIPELINE_PROMPT.md](../rebuild/UK_SCREEN_DESIGN_PIPELINE_PROMPT.md) · **Grammar:** [UK_COM_LAYOUT_GRAMMAR.md](../research/UK_COM_LAYOUT_GRAMMAR.md)

## Status

| Metric | Value |
|--------|-------|
| Fleet `index.vue` | **86** |
| Design MD | **86 / 86** |
| MD status | **implemented (86)** · approved (0) |
| Phase 2 | **COMPLETE** — 2026-08-28 |
| FE build | `npm run uk -- build --force` **PASS** |

## Status legend

| Design MD | Meaning |
|-----------|---------|
| draft | MD written, awaiting review |
| approved | Ready for Phase 2 code |
| implemented | Phase 2 closed for screen (code +/or verified ADR keep) |

## Phase 2 summary

| Wave | Scope | Result |
|------|--------|--------|
| P0 | Command placement DATA001/004/005/006, FRP003 | `#actions` |
| P1 | DATA101/102, APAR101, FORM101, APAR002 | `nts-t-grid` / tab-panel |
| Fleet | CFO102/103 catalogs, CFO/CBM/HOME lists, verify Done/none | closed |
| ADR keep | BCTC/CF03 matrices, Dupont, editable cells, DEMO stubs | documented in MD |

## Remaining

**0** — Phase 2 complete.
