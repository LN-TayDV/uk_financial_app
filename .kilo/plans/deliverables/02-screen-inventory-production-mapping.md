# Screen Inventory & Production Mapping

Source: `.claude/screens/SCREEN_MASTER/REGISTRY.md`, `.claude/screens/SCREEN_MASTER/MATRIX.md`.
Unit: 72 screen groups (87 SPEC variants). Contexts: 18.

## Production path convention

`uk.fn/fn.web/nts.uk.fn.web/src/main/webapp/view/{context}/{nnn}/{section}/` (FE)
`uk.fn/fn.ctx/{context}/` (BE domain), `uk.core/application/web/api/{context}/` (BE API).

## Mapping (context → group count → production priority)

| Context | Groups | Variants | Production Priority | Status |
|---------|--------|----------|---------------------|--------|
| HOM | 1 | 1 | P0 | Done (prototype) |
| PFL | 2 | 7 | P0 | Prototype |
| SEC | 3 | 4 | P0 | Prototype |
| ORD | 2 | 3 | P0 | Prototype |
| ACC | 6 | 8 | P0 | Partial |
| TAX | 2 | 4 | P1 | Partial |
| ANL | 2 | 2 | P1 | Prototype |
| SET | 4 | 7 | P2 | Done |
| APA | 5 | 5 | P0 | None |
| CAS | 5 | 5 | P0 | Partial |
| CFN | 6 | 6 | P0 | None |
| DAT | 14 | 14 | P0 | Partial |
| FRM | 4 | 4 | P1 | None |
| GOV | 2 | 2 | P0 | None |
| SYS | 6 | 6 | P2 | Partial |
| TSX | 8 | 8 | P1 | None |
| UID | 2 | 2 | P2 | Partial |
| AUTH | 1 | 1 | P0 | None |

Total: 72 groups / 87 variants.

## Full group list

See REGISTRY.md §SCREEN CHI TIẾT + LEGACY SCREENS for canonical group IDs.

## Status legend

- Done: production view exists
- Prototype: HTML prototype only
- Partial: some production assets
- None: no production assets yet
