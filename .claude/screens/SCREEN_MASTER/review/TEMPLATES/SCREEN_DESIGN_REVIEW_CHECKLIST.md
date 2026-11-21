# TEMPLATE — Screen Design Review Checklist

> **Dùng cho:** mỗi màn hình, điền vào `.claude/screens/SCREEN_MASTER/review/screens/{SCREEN_ID}.md`.
> **Nguồn luật:** `.claude/governance/LAW.md` (visual) · `s7/12-component-interaction-behavior.md`
> (component behaviour) · `s7/13-financial-layout-systems-library.md` (archetype) ·
> `s4` §19.1 (number semantics). **Không chép lại luật — chỉ chấm điểm theo tham chiếu.**
>
> **Bắt buộc:** mọi mục phải có verdict (PASS / FAIL / N-A) **và** evidence. Mục FAIL
> → ghi vào `UX_UI_ISSUE_REGISTER.md`. Không có mục trống.

---

## 0. Identity

| Field | Value |
|---|---|
| Screen ID | `CTX-NNNv` |
| Domain | |
| Bounded Context | |
| Primary Actor | |
| Business Objective | |
| Reviewer | |
| Review date | |
| Prototype file | `.claude/screens/prototype/src/views/<ctx>/<nnn>/<v>/index.vue` |
| SPEC | `.claude/screens/<CTX>/<NNN>/<v>/SPEC.md` |

## 1. Domain & Business Design Review (§3.1)

| # | Criterion | Verdict | Evidence |
|---|---|---|---|
| 1.1 | Business goal stated in the screen's own terms (not a screen title) | | |
| 1.2 | Primary actor identified; their decisions served | | |
| 1.3 | The business questions this screen answers are listed | | |
| 1.4 | The information the user *must* see is distinguished from the information they *may* want | | |
| 1.5 | The actions the user must take are listed and each maps to a use case | | |
| 1.6 | Screen ↔ Domain ↔ Entity relation is explicit (§36A) | | |
| 1.7 | Input data and output data are named with owners | | |
| 1.8 | Business rules that constrain display/interaction are identified | | |
| 1.9 | Chain Domain → Entity → Data → Calculation → Analytics → Screen is demonstrably unbroken for this screen | | |
| 1.10 | No field/rule/calculation on this screen lacks a source | | |

## 2. Information Architecture Review (§3.2)

| # | Criterion | Verdict | Evidence |
|---|---|---|---|
| 2.1 | Overall screen structure recorded (zones, order of content groups) | | |
| 2.2 | Information hierarchy is explicit — primary vs supporting vs analytical vs contextual vs actions | | |
| 2.3 | Order of content groups is justified by task, not by habit | | |
| 2.4 | Functional groups are placed where the user expects them | | |
| 2.5 | Primary information is not displaced by chrome | | |
| 2.6 | Information density is appropriate to the task (not minimal-by-default, not crammed) | | |
| 2.7 | Values that must be compared are visually comparable (alignment, same units, same precision) | | |
| 2.8 | Navigation into and out of the screen is clear and matches §3/§14 | | |
| 2.9 | The layout's behaviour as data grows (10 → 1 000 rows / 1 → 50 periods) is defined | | |
| 2.10 | **An alternative layout was considered and recorded, with the reason the current one won** | | |

> 2.10 is the anti-anchoring row. "It was already specified" is **not** a valid reason —
> record the alternative and the trade-off, or the alternative was not actually evaluated.

## 3. Visual Design Review (§3.3)

> Graded against `LAW.md` MUST / MUST NOT + the s7 catalog. Cite the rule, not a paraphrase.

| # | Criterion | Verdict | Rule / Evidence |
|---|---|---|---|
| 3.1 | Grid and layout follow `LAW.md` (desk order: Criteria → cards → content → `#actions`) | | |
| 3.2 | Spacing uses the token scale; no ad-hoc gap; no gap used to shrink width | | |
| 3.3 | Alignment is consistent (label/control edges, numeric columns) | | |
| 3.4 | Typography hierarchy is clear; no more than the allowed heading levels | | |
| 3.5 | Component sizing matches the shared components / density budget | | |
| 3.6 | Colour carries meaning, not decoration; financial semantics not overridden by brand | | |
| 3.7 | Border and elevation are used to express hierarchy, not to decorate every box | | |
| 3.8 | Visual hierarchy matches the information hierarchy from §2 | | |
| 3.9 | Responsive behaviour is specified and does not break the primary task | | |
| 3.10 | Design-system consistency: no one-off colours/spacing/type in the screen's own CSS | | |
| 3.11 | Readable at high data density (numeric columns, long labels, many periods) | | |
| 3.12 | **Presentation quality was not traded against financial-data legibility** | | |

## 4. Financial Product UX Review (§3.7)

> Archetype ∈ {financial statement, cash flow, portfolio allocation, performance
> attribution, scenario analysis, sensitivity analysis, correlation matrix, period
> comparison, reconciliation, ledger, transaction history, risk analysis, reference
> lookup, other}.

| # | Criterion | Verdict | Evidence |
|---|---|---|---|
| 4.1 | The screen's financial archetype is named | | |
| 4.2 | The presentation form matches that archetype (a table stays a table; a matrix stays a matrix) | | |
| 4.3 | **No table/matrix was replaced by cards** for ease of implementation or modernity | | |
| 4.4 | Period-over-period comparison is supported where the archetype requires it | | |
| 4.5 | Object-to-object comparison is supported where required | | |
| 4.6 | Variance / change tracking is visible and correctly signed | | |
| 4.7 | Anomalies are detectable (threshold, breach, outlier, exception) | | |
| 4.8 | Relationships between entities are analysable (attribution, correlation, allocation) | | |
| 4.9 | Data provenance is traceable from the screen (source / period / as-of) | | |
| 4.10 | Metric context is legible (units, currency, basis, actual vs forecast) | | |
| 4.11 | Missing data ≠ zero (blank shown as "—", indeterminate Δ shown as "—") | | |
| 4.12 | Money carries an explicit currency code; percentages carry their scale | | |

## 5. Component-Level Review (§3.4) — *summarised here, detailed in the matrix file*

> Every component type **actually present** on this screen is reviewed. Presence in the
> DOM is not a review. See `COMPONENT_INTERACTION_REVIEW_MATRIX.md`.

| # | Criterion | Verdict | Evidence |
|---|---|---|---|
| 5.1 | Every component present on the screen appears in the matrix | | |
| 5.2 | Each is judged on: needed? · placement · size & presentation · naming · clarity · states · missing/redundant actions · better alternative · design-system consistency | | |
| 5.3 | No component exists only to "complete the interface" (fake button, decorative control) | | |
| 5.4 | Destructive actions are visually and behaviourally distinct | | |

## 6. Functional Interaction Review (§3.5) — *detailed in the matrix file*

| # | Criterion | Verdict | Evidence |
|---|---|---|---|
| 6.1 | Every action declared in SPEC §6 is reachable in the prototype and produces its stated output | | |
| 6.2 | Dropdown/select: opens, filters, selects, closes, and updates the bound value | | |
| 6.3 | Combobox: long lists, no-match, and free-text behaviour are correct | | |
| 6.4 | Modal: open, close, confirm, cancel, and escape all behave | | |
| 6.5 | Forms validate correctly and show the error at the point of failure | | |
| 6.6 | Delete asks for confirmation where the action is irreversible | | |
| 6.7 | Settings persist and actually apply | | |
| 6.8 | Filters change the data set (not just the label) | | |
| 6.9 | Sorting and pagination operate over the correct set | | |
| 6.10 | Export covers the scope the user is looking at, with the active filters | | |
| 6.11 | **No fake interaction**: every button does something observable | | |
| 6.12 | Backend-absent behaviour is labelled `MOCK` / `UNVERIFIED` / `DOMAIN_GAP` — never reported as production-complete | | |

## 7. State & Edge Case Review (§3.6)

| # | State | Required? | Handled? | Reachable? | Evidence |
|---|---|---|---|---|---|
| 7.1 | INITIAL | | | | |
| 7.2 | LOADING | | | | |
| 7.3 | EMPTY | | | | |
| 7.4 | POPULATED | | | | |
| 7.5 | ERROR | | | | |
| 7.6 | VALIDATION | | | | |
| 7.7 | EDITING | | | | |
| 7.8 | READ-ONLY | | | | |
| 7.9 | DISABLED | | | | |
| 7.10 | PERMISSION DENIED | | | | |
| 7.11 | SUCCESS | | | | |
| 7.12 | CONFIRMATION | | | | |

Additional states that arise from this screen's own interactions (modal open, filter
applied, export running, breach triggered) are listed separately below and must also be
handled:

| Extra state | Handled? | Evidence |
|---|---|---|
| | | |

**Rule:** the default happy path alone is **not** sufficient. Rows marked "not required"
must still carry a reason.

## 8. Design Critique & Improvement Loop (§3.8)

> The screen is reviewed **against the business requirement** by an independent pass
> that actively hunts for problems. Self-check for absence of errors is **not** a critique.

| # | Criterion | Verdict | Evidence |
|---|---|---|---|
| 8.1 | Business requirement restated from the domain artifact (not from the screen) | | |
| 8.2 | Reviewed against information architecture | | |
| 8.3 | Reviewed against visual quality | | |
| 8.4 | Reviewed per component | | |
| 8.5 | Reviewed against interaction behaviour | | |
| 8.6 | Reviewed for real-world usability (a real analyst, a real day, real data volume) | | |
| 8.7 | Sub-optimal points **actively sought** and listed (not only defects found by chance) | | |
| 8.8 | Improvement proposals recorded with a rationale | | |
| 8.9 | Improvements implemented | | |
| 8.10 | Re-checked after improvement | | |
| 8.11 | **If no issue was found:** what was checked, what evidence supports the conclusion, and why the design was kept as-is — recorded explicitly | | |

## 9. Verdict

| Status | Verdict | Basis |
|---|---|---|
| `TECHNICAL_PASS` | | |
| `DOMAIN_PASS` | | |
| `FUNCTIONAL_PASS` | | |
| `DESIGN_REVIEW_PASS` | | |
| `UX_REVIEW_PASS` | | |
| `SCREEN_ACCEPTANCE_PASS` | | *(set only by SCREEN-MASTER GATE I)* |

**Open findings:** CRITICAL __ · HIGH __ · MEDIUM __ · LOW __ (register: `UX_UI_ISSUE_REGISTER.md`)
