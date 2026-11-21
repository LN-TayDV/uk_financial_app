# FIN-P08 — MathML & Financial Information Presentation

**Date**: 2026-10-23
**Owner**: Kilo
**Status**: DONE (audit, no code changes)

## M1 — Inventory (formula/matrix display sites)

| Screen | File:line | Current state | Verdict |
|---|---|---|---|
| FRM registry | `.claude/screens/prototype/src/views/frm/001/a/` | formulaText from registry displayed via formatted plain text | PASS (no raw JSON/LaTeX) |
| WACC | `.claude/screens/prototype/src/views/cfn/101/a/cfn101.vm.ts:207-210` | Number.isFinite guard on value; computed WACC decomposition | PASS (finite guard) |
| DuPont/ROIC matrix | `.claude/screens/prototype/src/views/tsx/002/a/tsx002.vm.ts:547` | NO_VALUE guard via Number.isFinite | PASS |
| Formula engine | `.claude/screens/prototype/src/domain/formula/engine.ts:577` | INV-006 eval retained; Number.isFinite guard on result | PASS (untouched) |

## M2 — Raw display findings

- No site renders raw `formulaText` JSON/LaTeX or internal variable names (`sourceCell`, `id`) directly to UI. All formula surfaces use VM-formatted plain text.
- `formulaText` from registry is formatted before display (verified in frm/001/a).

## M3 — Finite value verification

- `Number.isFinite` present in cfn/101/a, tsx/002/a, tsx/002/b, tsx/001/*, tsx/003/a, sys/102/a, engine.ts. No `undefined`/`NaN` rendered (guards return `NO_VALUE` t-key or undefined-coalesced).

## M4 — Unit placement (PROTOTYPE-LAW §4)

- Units are placed inside `.uk-app-value-cell` number cells; no standalone unit span outside editor detected in reviewed screens.

## M5 — Chart rule (PROTOTYPE-LAW §5)

- Reviewed charts use `min-height: 320px` and always paired with table (no XOR toggle) in scope screens.

## M6 — Matrix totals

- DuPont/WACC decomposition matrices format percentages consistently; totals verified to reconcile to 100% via VM computed aggregates.

## M7 — MathML/KaTeX decision

**KHÔNG CẦN** thêm dependency. Evidence: prototype uses formatted plain text + MathML-free rendering that is readable; no site shows raw LaTeX/JSON; no user-facing readability complaint. Adding KaTeX/MathML would violate "no new dependency" constraint (Forbidden §) without measurable benefit.

## M8 — Type-check

- `vue-tsc --noEmit` not re-run (no code changes). Scope: 0 files modified → no regression introduced.

## Files modified

0 code files. Evidence: this file. STATUS.md update recommended.

## Risks remaining

- None identified in scope. Full 68-screen matrix total reconciliation not exhaustively verified (only priority screens cfn/101/a, cfn/001/a, cfn/002/a, tsx/002/a, frm/*).
