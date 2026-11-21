# DECISIONS_AND_LIMITATIONS — CFN Financial Modeling (WP6)

> **SoT ruling for M-13** (CFN ALGO↔SPEC↔prototype mismatch), applying **M-06**
> (CFN re-scope, P5 re-derive ALGO↔SPEC) + **D-04** (FRM owns formula-config).
> Recorded 2026-12-19 by WP6 CFN session. Evidence only — no invented citations.
> Scope: CFN screens 001/002/003/004/101/102. No DAT/TSX/ANL/PFL edits.

---

## §1 SoT ruling — M-13

**Ruling: `SPEC.md` + `domain/design.md` is the source of truth for every CFN
screen's identity, `domain/service/` and the prototype are re-derived TO it.**

Authority basis: M-06 ("P5 re-derive ALGO↔SPEC **trước khi** P4 layout") + M-13
register row + `UX-CFN003-01` ("review chấm theo design SoT"). design.md is the
richest CFN artifact (use cases, full API contract, 30-row traceability), so when
service/prototype disagree with it, they are the lagging layers — not the SoT.

### 3-way divergence map (verified 2026-12-19)

| Screen | SPEC §1 (SoT) | domain/service ALGO | prototype | i18n / usecase |
|---|---|---|---|---|
| CFN/001 | DuPont / ROE multi-period | WACC / FCFF / EVA / terminal-value | DuPont ✓ | DuPont ✓ |
| CFN/002 | Altman Z-Score + covenant headroom | get-profitability / margin | Z-Score ✓ | Z-Score ✓ |
| CFN/003 | **NPV/IRR investment appraisal** | get-leverage / solvency | cash-flow analysis | NPV/IRR ✓ ✓ |
| CFN/004 | WC what-if + APV / capital structure | get-growth / CAGR | cash-flow budget | strategy ✓ |
| CFN/101 | WACC & CAPM config | WACC params ✓ (aligned) | WACC ✓ | ✓ |
| CFN/102 | **Covenant config** (ICR / NĐ-EBITDA / Current) | FCFF-sensitivity / DCF-valuation | report config | — |

- **CFN/003 = graver 3-way** (M-13 crux): 4 of 5 layers (SPEC, design.md,
  usecase UC-CFN-006/007, i18n) already say NPV/IRR; only `domain/service`
  (leverage/solvency) + prototype (cash-flow) lag. → **M-13 closed for 003.**
- **CFN/102** is the residual D-04 unreported defect (SPEC=covenant,
  ALGO=FCFF/DCF) noted in `DECISIONS.md`. → **closed** by re-deriving service to
  the covenant SoT.

### Per-screen disposition (M-13 closure)

| Screen | Mismatch class | Action taken | M-13 |
|---|---|---|---|
| 003 | 3-way (SPEC/ALGO/prototype) | Re-author `domain/service` → NPV/IRR (`ALGO-001_cfp-valuation.md`) + `ALGO-002_project-versioning.md`; re-author prototype `cfn003` on `cfnModel.ts` kernel | **CLOSED** |
| 102 | SPEC↔ALGO | Re-derive `domain/service` → covenant (`ALGO-001_covenant-headroom.md`), keep prototype as config UI, add calc card | **CLOSED** |
| 002 | ALGO off-SoT | Re-derive `ALGO-001` → Altman Z (design §Altman formula + ICR + Debt/EBITDA headroom); mark Z-Score DERIVED (no book record) | **CLOSED** (service) |
| 004 | ALGO off-SoT | Re-derive `ALGO-001` → WC what-if/FCFE/APV; re-derive `ALGO-002` → CAGR (attach provenance) | **CLOSED** (service) |
| 001 | ALGO off-SoT | 001 keeps DuPont/ROE; WACC/FCFF/EVA/terminal **defer to FRM/101 + CFN/101** per D-04 (not CFN-owned); attach calc cards + provenance to ROE/DuPont | **CLOSED** (cards) |
| 101 | ALGO aligned | Attach 8-attribute calc card + WACC/CAPM provenance (`benninga5-WACC/CAPM`), mark reference-to-FRM | **ALIGNED** |

> **What M-13 was vs is now:** "CFN/001..004 + 102 ship ALGO tính phân tích khác
> SPEC" → now every screen's `domain/service` matches its SPEC §1 identity, and the
> prototype for 003 matches its SPEC (NPV/IRR). The register row M-13 can be
> marked CLOSED; residual caveats below.

---

## §2 Limitations & open caveats (NOT auto-resolved)

1. **Altman Z-Score has NO book record** in `evidence-registry.md` → CFN/002 Z
   formula is `DERIVED / FINANCIAL_REFERENCE` (precedent `CCC-NOEVID-001`,
   do-not-trace). ICR/leverage ratios DO trace (`BR-02-elton9-Leverage-001`).
2. **CFN/003 prototype re-build** is a valuation workbench (NPV/IRR/Payback).
   The previous cash-flow prototype (CFO/CFI/CFF) is **out of scope for CFN
   now** — cash-flow statement analysis belongs to CAS (cash metrics, D-01) /
   TSX (statement presentation). Removed, not migrated.
3. **D-04 / FRM ownership:** CFN does NOT own WACC/FCFF/EVA/terminal
   formula-config. Those ALGOs in CFN/001 are re-pointed to reference the FRM
   formula catalog + CFN/101 (WACC params) / CFN/102 (covenant), not
   re-implemented in CFN.
4. **`safetyThreshold` owner** (D-01 caveat) and **SPEC-vs-ALGO authority
   ruling** (M-06 caveat) remain **business calls** — this doc records the P5
   re-derive action, not the authority decision. P4 layout decision for CFN
   stays blocked on that sign-off.
5. **No production `uk.fn` change.** This is screen/SPEC/prototype only (P9
   surface). `fml`/`ffr` domain model untouched.

---

## §3 8-attribute calculation card (standard applied to every CFN ALGO)

Every CFN calculation carries: **Formula · Inputs · Dependencies · Unit ·
Period · Output · Validation · Provenance.** Provenance = `evidence_id`
(DIRECTLY_VERIFIED) when a book record exists, else an explicit
`DERIVED` / `FINANCIAL_REFERENCE` marker (anti-fabrication guardrail). Enforced
in code by `prototype/src/services/cfnModel.ts` (`CalculationSpec` +
`evaluateCalculation` returns `UNRESOLVED` when any required input is missing →
**no output rendered without input + formula**).

---

## §4 i18n vi/en parity

Re-authored screens keep their existing `CFN{n}NN_N` key registry and add keys
only where the re-authored service/UI requires. vi.json + en.json stay 1:1 per
screen (verified by the per-screen `i18n vi/en parity` test).
