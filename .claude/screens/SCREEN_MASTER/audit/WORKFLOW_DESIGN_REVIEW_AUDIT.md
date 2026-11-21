# WORKFLOW DESIGN-REVIEW AUDIT — WP1 (Workflow Audit) + WP2 (Integration Mapping)

> **Track ID:** `WP` (Workflow Process track) — **deliberately NOT `P1…P5`**.
> `P1…P13` is the SCREEN-MASTER reconstruction chain (`SCREEN-MASTER-TASK.md` §26);
> `P1…P12` is the production chain (`.claude/work/README.md`). Reusing those IDs for a
> one-off governance track would create a third colliding numbering. WP1…WP5 is a
> **closed, one-off** track: WP1 audit → WP2 mapping → WP3 workflow update → WP4
> consistency → WP5 baseline. It does **not** add a recurring phase to either chain.
>
> **Date:** 2026-11-05 · **Scope:** read-only audit of the *screen development workflow*
> (not of any screen) + the integration mapping that follows from it.
> **No code changed by WP1/WP2.** WP3 changes workflow documents and skill SoTs only.

---

# PART A — WP1: WORKFLOW AUDIT

## A.1 What was read (the actual current workflow)

| Source | Role in the workflow | Read |
|---|---|---|
| `.claude/work/tasks/SCREEN-MASTER-TASK.md` (1103 L) | Master directive: PART I–XVI, §26 phase table P1–P13, §28 Gate A–I, §29–§30 acceptance | ✅ full |
| `.claude/governance/LAW.md` (43 L) | Living UI SoT — MUST / MUST NOT | ✅ full |
| `.claude/governance/fn-router.md` (112 L) | Lane routing, skill ownership, conflict precedence | ✅ full |
| `.claude/skills/s5-domain-design/SKILL.md` | Domain/business design (Lane A) | ✅ full |
| `.claude/skills/s7-screen-design/SKILL.md` + `12-component-interaction-behavior.md` + `15-component-selection-matrix.md` + `14-chrome-density-budget.md` + `CHECKLIST-vue-edit.md` + `scripts/validate_spec_structure.py` (551 L) | Screen/UI design (Lane C) | ✅ SKILL + validator full; catalog files sampled |
| `.claude/skills/s10-implementation/SKILL.md` | Implementation | ✅ full |
| `.claude/skills/s11-i18n/SKILL.md` | i18n bundle | ⬜ header only (not on the review path) |
| `.claude/skills/s12-review-audit/SKILL.md` (202 L) + `68-SCREEN-AUDIT.md` | **The reviewer gate** | ✅ full |
| `.claude/skills/s13-evidence-audit/SKILL.md` (196 L) | Independent evidence verification | ✅ full |
| `.claude/work/README.md` §Hard Gates, `.claude/work/STATUS.md`, `.claude/work/CHECKPOINT.md` | Production chain state + Q1–Q8/U1–U17 hard gates | ✅ |
| `.claude/work/tasks/P3-quality-scorecard.md`, `P12-independent-review.md` | Scoring gate + final independent review | ✅ |
| `.claude/screens/SCREEN_MASTER/**` (11 files) | P1/P2/P3 audit artifacts of the reconstruction chain | ✅ |
| `.claude/screens/ACC/001/a/SPEC.md` | The concrete artifact every gate consumes | ✅ full §1–§14 sampled |

## A.2 The current workflow, as it actually operates

```
SCREEN-MASTER chain:   P1 audit → P2 domain → P3 workflow → P4 architecture → P5 UX research
                       → P6 SPEC → P7 navigation → P8 design system → P9 prototype
                       → P10 interaction → P11 cross-screen → P12 validation → P13 final review
GATES:                 A  B  C  D  E  F  G  H  I   (SCREEN-MASTER-TASK.md §28)

PER-SCREEN chain:      s5-domain-design → s7-screen-design → s11-i18n → s12-review-audit
                       → s10-implementation → s13-evidence-audit
PRODUCTION chain:      P1–P12 (.claude/work) with hard gates Q1–Q8 + U1–U17
```

## A.3 Where design review / UX already exists (and how far)

| Review activity | Where it exists today | Depth |
|---|---|---|
| Business intent per screen | `s5` Step 1 research, `s7` SPEC §1–§2, SCREEN-MASTER §15/§16A | **Declarative** — the *what* is written down; no adversarial check that the screen answers the right question |
| Information architecture | `s7` SPEC §4.1–§4.7 (pattern, zones, wireframe, slot/binding sheet) | **Descriptive** — the layout is *documented*; nothing asks "is this the best layout?" or records a rejected alternative |
| Visual design rules | `LAW.md` MUST/MUST NOT, s7 catalog 13–16, `CHECKLIST-vue-edit.md` | **Rule set** — strong and specific, but applied as *lint on a diff*, never as *a per-screen design verdict* |
| Component behaviour | `s7/12-component-interaction-behavior.md` (keyboard/focus/states), `s7/15-component-selection-matrix.md` (which tag) | **Primitive-level SoT** — covers *how a control behaves*, never *whether this screen needs this control, here, at this size, under this name* |
| Financial UX | `s7` §14.1 SDL archetypes, SCREEN-MASTER §18 research, `s4` §19.1 number semantics | **Pattern library** — a menu of layouts; no per-screen fitness verdict |

## A.4 The gap — exactly where a bad screen still passes

**This is the core finding of WP1.** The acceptance path contains **five** gates, and
**none of them asks a design or UX question**. Every one is structural.

| Gate | Where | What it actually checks | Design question asked? |
|---|---|---|---|
| `s12-review-audit` §36A | skill | Every screen item traces to a domain source, DTO field, use case, state | ❌ |
| `s12-review-audit` §36B | skill | 13 canonical structural rows present | ❌ |
| `s12-review-audit` §36D | skill | i18n keys use the screen prefix | ❌ |
| `s12-review-audit` §7 / §9 | skill | DTO has TS types; state machine has ≥3 of INITIAL/LOADING/LOADED/ERROR | ❌ (≥3 states is a *floor*, and the floor is the default happy path) |
| `s7` automated validator | script | 14 sections exist and are ordered; §4 has zones; §13 prefix | ❌ (presence, not quality) |
| P3 scorecard Q1–Q8 | `work/README` | domain fidelity, backend wiring, formula provenance, i18n parity, test count, `vue-tsc`, no `console.log`, no SHELL | ❌ |
| P12 independent review | `work/tasks` | re-runs the same 3 commands + spot-checks 5 screens | ❌ (spot-check inherits the same structural lens) |

**Consequence — the failure mode the directive names.** A screen can:
- satisfy §36A with 10 correctly-traced rows,
- carry a §36B table that is all `PASS`,
- have a 4-state machine, TypeScript DTOs, prefixed i18n keys, 14 sections in order,
- have `vue-tsc` green, a passing `*.test.ts`, zero `console.log`, and formula IDs traced
  to `FormulaCatalog`,

and still be **unusable**: KPI strip above the fold pushing the table below it, a
`<select>` where a period picker is needed, three tabs that mix unrelated content,
a Δ% column whose sign colour contradicts its direction, a delete action with no
confirmation, an "Add to watchlist" button that mutates nothing.

**Every one of those gates returns PASS on it.** They are checking *that the screen
exists and is well-formed*, not *that it works well*. That is precisely the
confusion the directive forbids: SPEC Compliance ≠ Design Quality, Component
Existence ≠ Functional Completeness, Technical PASS ≠ Screen Acceptance.

### A.5 Specific, verifiable holes

| # | Hole | Evidence |
|---|---|---|
| H-1 | **No per-screen design verdict artifact exists.** `grep -rl "Design Review\|Design_Critique\|Acceptance Evidence\|Interaction Review"` over `.claude/**` (excluding archive) returns **no** workflow artifact — only incidental "UX" mentions inside SPECs. | `.claude/screens/**` grep, 2026-11-05 |
| H-2 | **`s12-review-audit` has no component-level review.** Its checklist covers §36A/§36B/§36D/§7/§9 + a financial-formula block (§EXCEL-01..12) that checks *arithmetic*, not *interface*. | `s12-review-audit/SKILL.md` §2 |
| H-3 | **No functional-interaction review.** `s12` checks that an action is *declared* in SPEC §6; `s10` checks that code matches the declaration. Nothing verifies the action *behaves* (open→select→close→value updates; delete confirms; filter changes the data set; export covers the right range). | `s10` §"Stop Condition"; `s12` §2 |
| H-4 | **State coverage is floored at the happy path.** `s7` validator requires ≥3 of INITIAL/LOADING/LOADED/ERROR; the directive's own §16.G lists 11 states. No gate requires EMPTY / VALIDATION / PERMISSION_DENIED / READ_ONLY / STALE to be *handled and verified*. | `validate_spec_structure.py` §`validate_section_9_state_machine` |
| H-5 | **No design critique loop.** Nothing in the workflow requires a second, independent pass that actively hunts for problems — every review is a *checklist completion*. | SKILL.md files of s5/s7/s10/s12 |
| H-6 | **No screen-level acceptance status vocabulary.** The directive §28 defines 9 *phase* gates; there is no per-screen PASS set that could distinguish "structurally sound" from "accepted". | `SCREEN-MASTER-TASK.md` §28 |
| H-7 | **The scoring gate has no design axis.** Q1–Q8 = 8 structural/technical axes. A screen can reach 100% with zero design review. | `work/README.md` §Hard Gates |
| H-8 | **The 90%-quality gate can therefore never be reached honestly.** P3's scorecard found **0 of 86** screens ≥90% and blocked on Q5/Q8 — *both structural*. The scorecard never even scored design, so "0 promotion candidates" says nothing about design quality. | `work/tasks/P3-quality-scorecard.md` §6 |
| H-9 | **Evidence audit cannot falsify a design claim.** `s13` cross-checks report ↔ git diff ↔ mtime ↔ 3 commands. It has no way to check "the reviewer looked at the screen", so a design PASS claim is unfalsifiable today. | `s13-evidence-audit/SKILL.md` §2 |
| H-10 | **Rollout is unmanaged.** 87 SPECs exist; 0 carry a design record. A naive "new mandatory gate" would block the entire tree with no triage path. | `validate_spec_structure.py --all` → 87 SPEC, 82 PASS / 5 FAIL |

### A.6 The 5 SPECs already failing structural validation (pre-existing)

`AUTH/001/a`, `DAT/007/a`, `DAT/200/a`, `DAT/201/a`, `DAT/202/a` — each has **12** §36B
rows where the validator requires ≥13. These are the 5 unregistered groups flagged as
F-A-02. Pre-existing; **not** caused by this audit; recorded here so WP3's changes are
not blamed for them.

---

# PART B — WP2: INTEGRATION MAPPING

## B.1 Design principle for the integration

Three constraints shape every decision below.

1. **No new recurring phase.** The directive's requirement is that design review becomes
   *part of* the existing phases, not a parallel workflow. → every activity is
   attached to an existing phase/skill/gate; `WP` adds no phase to either chain.
2. **No new authority for the same thing.** Where a SoT already exists
   (`LAW.md` for visual rules, `s7/12` for component behaviour, `s7` §4 for IA,
   `s4` §19.1 for number semantics), the new criteria **reference** it — they do not
   restate it.
3. **Every new criterion must be checkable.** A criterion no one can verify is
   decoration. Each new gate line names *what artefact* carries the evidence and
   *how* it is falsified.

## B.2 Activity → existing Phase mapping (the required table)

| Existing Phase | Current responsibility | Design-review content to add | Gate / Deliverable affected |
|---|---|---|---|
| **s5-domain-design** (Lane A) | Domain research → entities → UC → DTO → rules | **§3.1 Domain & Business Design Review.** Mandate an explicit *Business Design Brief* block per screen: business goal · actor · business questions answered · information the user must see · actions the user must take · Screen↔Domain↔Entity relation · input/output data · business rules that constrain display & interaction. Chain must be demonstrably Domain→Entity→Data→Calc→Analytics→Screen before layout work starts. | `s5` GATE Step 7 (§BA-0..§BA-5) gains a **§BA-6 Business Design Review** line. `SCREEN-MASTER` GATE B gains "business brief complete per screen". |
| **s7-screen-design** §4 (Lane C) | IA: pattern, zones, wireframe, slot/binding sheet | **§3.2 Information Architecture Review.** §4 becomes *evaluative*, not only descriptive: record the alternative considered and why it lost; grade information hierarchy, grouping order, primary vs supporting, density, comparability, navigation, and behaviour as data grows. **§3.7 Financial Product UX.** §4.1 must record an explicit fitness verdict for the screen's financial archetype (statement / cash-flow / allocation / attribution / scenario / sensitivity / correlation / period-comparison / reconciliation / ledger / risk) against the §14.1 archetypes — and the verdict must reject "card-ify the table" shortcuts. | `s7` §4 gains **§4.8 IA Review** + **§4.9 Financial UX Fit**. `SCREEN-MASTER` GATE D (architecture) + GATE E (spec) both require §4.8/§4.9 non-empty. |
| **s7-screen-design** §4/§5 (visual) | Layout, spacing, typography, tokens | **§3.3 Visual Design Review.** A per-screen visual verdict against `LAW.md` MUST/MUST NOT + the s7 catalog: grid & layout · spacing & alignment · typography · component sizing · colour · border & elevation · visual hierarchy · responsive behaviour · design-system consistency · readability at high data density. Rule for Finora: presentation quality never trades against financial-data legibility. | New **`SCREEN_MASTER/review/screens/{SCREEN_ID}.md` §Visual Design Review**, graded against `LAW.md` (reference, not restated). Feeds s12. |
| **s12-review-audit** | Structural audit of SPEC before code | **§3.4 Component-Level Review** (mandatory, per component type actually present) · **§3.5 Functional Interaction Review** · **§3.6 State & Edge Case Review** · **§3.7 Financial UX Review** (screen-level verdict) · **§3.8 Design Critique & Improvement Loop**. This is where the acceptance decision is made, so this is where the review must live. | `s12` gains 5 new checklist blocks + **6 per-screen PASS statuses** + issue-register format. `SCREEN-MASTER` GATE F/G/H and **GATE I** consume them. |
| **s10-implementation** | Code that matches the SPEC | **§3.5 continued — verification, not declaration.** Stop condition changes from "code matches SPEC" to "code matches SPEC **and** the declared behaviour was exercised**. Every §6 action must be reachable and produce its stated output; every §9 state must be reachable. MOCK / UNVERIFIED / DOMAIN_GAP must be labelled per behaviour — never reported as production-complete. | `s10` Stop Condition gains "interaction exercised". `SCREEN-MASTER` GATE G (interaction quality) becomes evidence-backed. |
| **s13-evidence-audit** | Falsify the driver's claims | **Falsifiability of design claims.** Extend the cross-check: a design/UX PASS must be backed by a review record whose per-screen rows are non-empty and whose findings carry an evidence pointer. A design claim with no record is FABRICATION, exactly like "80 views done" with 0 files changed. | `s13` §2 checklist gains a design-claim check. GATE I cannot pass on unbacked design claims. |
| **SCREEN-MASTER P3 (quality scorecard)** | 90% gate + 8 hard gates | **§3.3/§3.4/§3.5 as a scored axis.** Add **Q9 — Design & UX Review** to the hard gates: no promotion without a non-empty design review record + a closed CRITICAL/HIGH finding set. | `work/README.md` §Hard Gates + `tasks/P3-quality-scorecard.md`. |
| **SCREEN-MASTER P13 / work P12 (final acceptance)** | Final architecture review; release readiness | **Final Screen Acceptance.** The per-screen status set (below) is the input; acceptance requires all six statuses for that screen, not a phase-level opinion. | `SCREEN-MASTER` GATE I + `work/tasks/P12-independent-review.md`. |

### B.3 The six per-screen PASS statuses (new, single definition)

None exists today (H-6), so this is genuinely new — defined **once**, in `s12-review-audit`,
and **reused** by GATE F/G/H/I, the Q9 hard gate, and the final acceptance. The directive's
requested names are used verbatim; the phase gates A–I are **not** duplicated.

| Status | Means | Set by | Evidence artefact |
|---|---|---|---|
| `TECHNICAL_PASS` | `vue-tsc` / build / i18n parity / no `console.log` green for this screen | `s13-evidence-audit` | command output + diff |
| `DOMAIN_PASS` | Screen items trace to domain source; no `DOMAIN_GAP` in the screen's own scope | `s12` §36A | `domain/design.md §6.1` + SPEC §10 |
| `FUNCTIONAL_PASS` | Declared actions and states are exercised and behave as specified | `s12` (new) + `s10` | interaction review matrix + test refs |
| `DESIGN_REVIEW_PASS` | IA, visual, and component reviews completed; no open CRITICAL/HIGH | `s12` (new) | review record §IA/§Visual/§Component |
| `UX_REVIEW_PASS` | Financial UX fit + state coverage + usability verdict recorded | `s12` (new) | review record §Financial UX/§States |
| `SCREEN_ACCEPTANCE_PASS` | All five above hold **for this screen** | `SCREEN-MASTER` GATE I | review record header + issue register |

**Rule:** `TECHNICAL_PASS` alone never implies any other status, and never implies
`SCREEN_ACCEPTANCE_PASS`. `s12` may set the first five; only GATE I sets the sixth.

**Rule (no-artefact ⇒ no-PASS):** a status may only be set `PASS` when an artefact points
to it **and** that artefact is non-empty. A status with no artefact means *not reviewed*,
not *passed*. No screen may silently inherit a quality verdict it never earned.

### B.4 Deliverables (5 requested artefacts) — where they live

| Requested artefact | Location | Shape |
|---|---|---|
| 1. Screen Design Review Checklist | `.claude/screens/SCREEN_MASTER/review/TEMPLATES/SCREEN_DESIGN_REVIEW_CHECKLIST.md` | One template, filled per screen |
| 2. Component Interaction Review Matrix | `.../TEMPLATES/COMPONENT_INTERACTION_REVIEW_MATRIX.md` | One template, filled per screen |
| 3. Screen Design Critique Report | `.../TEMPLATES/SCREEN_DESIGN_CRITIQUE_REPORT.md` | One template, filled per screen |
| 4. UX/UI Issue Register | `.claude/screens/SCREEN_MASTER/review/UX_UI_ISSUE_REGISTER.md` | **Single global register**, keyed by Screen ID (never one doc per screen) |
| 5. Screen Acceptance Evidence | `.../TEMPLATES/SCREEN_ACCEPTANCE_EVIDENCE.md` | One template, filled per screen |

**Storage rule (satisfies "không tạo bộ tài liệu riêng cho từng màn hình"):** all four
per-screen templates are filled into **one file per screen** —
`.claude/screens/SCREEN_MASTER/review/screens/{SCREEN_ID}.md` — keyed by Screen ID, with
a fixed section order. Findings live in the **global issue register**, not in scattered
per-screen files, so a defect is visible across screens.

> **Screen ID = canonical i18n prefix** (singleton `APA001`, sibling `PFL002E`), theo
> `resolve_screen_layout()` — cùng bộ luật validator §13 dùng. Bảng mapping đủ 87 màn:
> `review/screens/SCREEN_ID_MAP.md` (87 unique, 0 collision).
>
> ⚠️ **Không dùng `{CTX}-{NNN}`**: 22/87 màn thuộc nhóm có nhiều variant sẽ đụng nhau
> (`PFL/002` a–f → 6 màn cùng key `PFL-002`; `SET/001` a–d; `TSX/001` a–c; `TSX/002` a–b;
> `ACC/002` a–c; `ORD/002` a–b; `SEC/002` a–b). Sửa ở WP6 (2026-11-06), 13 file.

**Severity — one set, mapped to the existing one.** `s12` already classifies findings
`P0/P1/P2`. The requested `CRITICAL/HIGH/MEDIUM/LOW` is the **same ladder under
register names**, so no parallel vocabulary is created:

| Register severity | `s12` level | Blocks |
|---|---|---|
| CRITICAL | P0 | `DESIGN_REVIEW_PASS`, `UX_REVIEW_PASS`, acceptance |
| HIGH | P1 | `DESIGN_REVIEW_PASS`, `UX_REVIEW_PASS`, acceptance |
| MEDIUM | P2 | acceptance (must be tracked, may stay open) |
| LOW | — (new, below P2) | tracked only |

### B.5 Overlap / duplication audit (as required by the request)

| Candidate overlap | Verdict |
|---|---|
| New "visual design review" vs `LAW.md` MUST/MUST NOT | **Not duplicated** — the new checklist *grades against* `LAW.md` by reference; `LAW.md` stays the sole rule source. |
| New "component review" vs `s7/12-component-interaction-behavior.md` | **Not duplicated** — `s7/12` owns *primitive behaviour*; the new matrix asks *whether this screen uses the right component, here, under this name and state* and references `s7/12` for the behaviour contract. |
| New "financial UX review" vs `s4` §19.1 + `s7` §14.1 | **Not duplicated** — those own the semantics/archetype catalogue; the new review records a *per-screen verdict* against them. |
| New "state review" vs `s7` SPEC §8/§9 | **Extended, not replaced** — §8/§9 keep declaring states; the review verifies each declared state is *handled and reachable*. |
| New "functional interaction review" vs `s13` | **Extended, not replaced** — `s13` verifies the *claim*; the new review verifies the *behaviour*. |
| A new "design" phase | **Rejected** — would be exactly the parallel workflow the request forbids. |

### B.6 Rollout rule (avoids blocking 87 screens at once)

New review criteria are **binding on**:
- any screen touched or reconstructed after this change (SCREEN-MASTER P9 onward), and
- any screen proposed for promotion (Q9 hard gate).

They are **not** retro-blocking on screens nobody has touched, because absence of a new
artefact is not evidence of a bad screen — it is evidence of an unreviewed one. Such
screens are marked `UNREVIEWED` in the issue register and enter the P9 triage queue.
**A review record is required before any PASS status can be claimed**, so no screen can
silently inherit a quality verdict it never earned.

---

# PART C — WP4: CONSISTENCY AUDIT

> Kiểm tra tính nhất quán sau khi tích hợp: dependency, Gate, vòng lặp, mâu thuẫn, và
> **khả năng thực hiện/xác minh** của từng tiêu chí mới.

## C.1 Dependency graph sau khi tích hợp

```
s4 (business SoT)
  ↓
s5 §BA-6 Business Design Brief ────────────────────────────┐
  ↓                                                        │
s7 §4.8 IA Review + §4.9 Financial UX Fit                   │
  ↓                                                        │
s12 Part 2 (design/UX/component/interaction/state review)│
  ↓                                                        │
s10 §3bis (interaction VERIFIED — declared ≠ working)      │
  ↓                                                        │
s13 §2bis (design claims falsifiable) ────────────────────┤
  ↓                                                        │
SCREEN-MASTER GATE F/G/H/I  →  SCREEN_ACCEPTANCE_PASS ────┘
  ↓
P3 scorecard (Q9 hard gate) → P12 independent review (Q9 re-check)
```

**Kiểm tra vòng lặp:** không có. Mỗi cạnh đi xuống; không cạnh nào quay lại node trên.
`§4.8`/`§4.9` là **producing** artefact ở P6; `s12` **consumes** chúng; `s12` không viết
lại §4. `s10` **produces** "Behaviour verified"; `s12`/`s13` **consume** nó. Một chiều.

**Kiểm tra mâu thuẫn:** xem C.3.

## C.2 Không có workflow chồng chéo

| Đối tượng | Sở hữu duy nhất | Nơi khác **tham chiếu** (không định nghĩa lại) |
|---|---|---|
| Luật UI (spacing, colour, chrome, units) | `LAW.md` | `s7` §4.8/§4.9, checklist §3, `s13` §2bis |
| Hành vi primitive (keyboard, focus, states) | `s7/12-component-interaction-behavior.md` | checklist §5, ma trận component |
| Chọn component | `s7/15-component-selection-matrix.md` | ma trận component |
| Ngữ nghĩa số tài chính | `s4` §19.1 | `s7` §4.9, checklist §4, `finoraFormat.ts` |
| Archetype layout tài chính | `s7/13-financial-layout-systems-library.md` | checklist §4.2, §4.9 |
| 6 trạng thái nghiệm thu | `s12-review-audit` §36E | `SCREEN-MASTER-TASK.md` §28/§29.1, `work/README.md` Q9, `tasks/P3` §7.1, `tasks/P12` |
| Template review record | `SCREEN_MASTER/review/TEMPLATES/` | `s7`, `s10`, `s12`, `s13` |
| Issue register | `SCREEN_MASTER/review/UX_UI_ISSUE_REGISTER.md` | `s12`, `s13` |

**Không có luật nào được định nghĩa ở hai nơi.** Severity ladder được **đặt tên lại**
(`P0/P1/P2` → `CRITICAL/HIGH/MEDIUM`) chứ không nhân bản — ánh xạ 1–1 ghi rõ ở `s12` §3.

## C.3 Kiểm tra mâu thuẫn (10 cặp dễ xảy ra)

| Cặp | Mâu thuẫn? | Cách giải quyết |
|---|---|---|
| `s7` validator đòi §9 ≥3 state ⟷ checklist §7 đòi 12 state | **Không** | Validator là **sàn** (smoke check); checklist là **yêu cầu review đầy đủ**. `s7` SKILL.md ghi rõ "sàn không thay thế review". Sàn được nâng lên thành yêu cầu ở tầng review, không ở tầng validator — vì nâng validator sẽ FAIL 87/87 SPEC ngay lập tức và không kiểm chứng được (xem C.5). |
| `s7` §4.8/§4.9 bắt buộc ⟷ 87 SPEC hiện chưa có | **Không** | Rollout (§B.6): §4.8/§4.9 binding cho màn bị đụng ở P9+ / promotion candidate; các màn còn lại mang **advisory warning** + `UNREVIEWED`. Validator có cờ `--strict-review` để bật binding. |
| Q9 hard gate ⟷ 87/87 màn chưa có review record | **Có, đã ghi nhận** | Đây là **hệ quả đúng** của việc quy trình cũ không có design review — không phải phát hiện mới về 87 màn. `tasks/P3` §7.1 ghi rõ: "87/87 Q9 = FAIL vì chưa review, không phải vì chất lượng kém". Màn chưa review = `UNREVIEWED`, không phải `FAIL` chất lượng. |
| `s12` mặc định READ-ONLY ⟷ Part 2 yêu cầu tạo review record | **Không** | `s12` vẫn không sửa SPEC/UI. Review record được tạo ở **Phase sản xuất** (P9/P10), không phải ở bước audit. Audit chỉ **ghi finding** vào register. |
| `s10` "code phải khớp SPEC" ⟷ §3bis "phải thực thi" | **Không** | §3bis **bổ sung**, không thay. Khớp SPEC là điều kiện cần; thực thi là điều kiện đủ cho `FUNCTIONAL_PASS`. |
| `s13` kiểm 3 lệnh ⟷ §2bis kiểm design claim | **Không** | §2bis bổ sung một bước cross-check mới; 3 lệnh vẫn nguyên vai trò technical evidence. |
| `CLAUDE.md` "default scope = `.claude/` only" ⟷ WP3 sửa skill + task docs | **Không** | Tất cả file sửa đều trong `.claude/`. `uk.fn`/`uk.vue`/`uk.core` không đụng. |
| "Không tạo thêm workflow chồng chéo" ⟷ việc tạo thư mục `review/` | **Không** | `review/` là **artefact store**, không phải workflow. Workflow độc lập = không; mọi hoạt động đã gắn vào phase/skill/gate có sẵn (B.2). |
| `SCREEN-MASTER-TASK.md` §26 (13 phase) ⟷ WP1…WP5 | **Không** | WP là track **one-off, đã đóng**, được ghi trong roadmap chứ **không** thêm vào §26. Đánh số `WP` để không đụng `P1…P13` và `P1…P12`. |
| `work/README.md` Q1–Q8 ⟷ Q9 | **Không** | Q9 là **điều kiện vắng mặt**, không phải điểm — không thể bù bằng Q1–Q8 tốt. Đã ghi rõ trong README. |

## C.4 Kiểm tra khả năng thực hiện & xác minh

> Một tiêu chí không kiểm chứng được thì không phải tiêu chí — nó là trang trí.

| Tiêu chí mới | Ai thực hiện | Bằng chứng | Kiểm chứng được bằng máy? |
|---|---|---|---|
| §4.8 IA Review có mặt + có "phương án thay thế" | `s7` | SPEC §4.8 | **Có** — `validate_spec_structure.py` (`validate_section_4_ia_review`) |
| §4.9 Financial UX Fit có mặt + có archetype | `s7` | SPEC §4.9 | **Có** — `validate_section_4_financial_ux` |
| Review record không rỗng | `s12` | `review/screens/{SCREEN_ID}.md` | **Có** — existence + non-empty check (`s13` §2bis) |
| Component review đầy đủ | `s12` | ma trận component | **Có** — coverage declaration (dòng present / dòng có component) |
| Behaviour verified | `s10` | cột "Behaviour verified" | **Có** — không còn `NO` |
| State coverage | `s12` | checklist §7 | **Có** — mọi state bắt buộc có verdict |
| Critique §5 có nội dung | `s12` | critique §5 | **Có** — non-empty check |
| Findings đóng | `s12` | register | **Có** — count CRITICAL/HIGH mở = 0 |
| Visual design review theo `LAW.md` | `s12` | checklist §3 | **Một phần** — checklist ghi rule id; việc phán xử thị giác là **phán đoán chuyên môn**, không tự động được. Đây là giới hạn thật, được ghi nhận thay vì giả vờ. |
| Financial UX fit (đặc thù nghiệp vụ) | `s12` | checklist §4 | **Không** — cần hiểu nghiệp vụ tài chính. Ghi nhận. |
| Usability thực tế | `s12` | critique §8 | **Không** — cần ngữ cảnh sử dụng thật. Ghi nhận. |

**Kết luận C.4:** 9/12 tiêu chí mới **kiểm chứng tự động được**; 3 tiêu chí cố hữu bản
chất là **phán đoán chuyên môn** (visual quality, financial-UX fitness, real-world
usability) — không tiêu chí nào trong số này có thể tự động hóa mà không biến thành
checklist rỗng. Đây là ranh giới thật của tự động hóa, được ghi rõ thay vì che giấu.

## C.5 Kiểm tra không gây tắc nghẽn (rollout safety)

| Kiểm tra | Kết quả |
|---|---|
| Validator có làm FAIL 87/87 SPEC không? | **Không** — advisory mặc định: `PASS 82 / FAIL 5`, y hệt baseline trước WP3. 5 FAIL đó là pre-existing (thiếu 1 dòng §36B ở AUTH/001, DAT/007, DAT/200–202). |
| Có gate nào chặn toàn bộ 87 màn ngay lập tức không? | **Không** — §4.8/§4.9 advisory; Q9 chỉ áp cho promotion candidate. |
| Màn chưa review bị gọi nhầm là "kém"? | **Không** — `UNREVIEWED` ≠ `FAIL`; register §D là triage queue. |
| Có màn nào tự động thừa hưởng verdict chưa kiếm được không? | **Không** — "no artefact ⇒ no PASS" là quy tắc ở cả `s12` §36E và `s13` §2bis. |

## C.6 Kiểm tra tuân thủ phạm vi bảo vệ

| Vùng | Trạng thái WP3 |
|---|---|
| `uk.fn` | **không đụng** |
| `uk.vue` | **không đụng** |
| `uk.core` | **không đụng** |
| `uk.fn/fn.web/view/` | **không đụng** (vẫn FORBIDDEN tới P10 + user approval) |
| `screens/REGISTRY.md` | **không đụng** (vẫn READ-ONLY) |
| `screens/prototype/` | **không đụng bởi WP3** (ngoại trừ fix build `sec/001/a` trước WP — xem Part D) |
| Domain / Entity Model / nghiệp vụ | **không tự sáng tạo** — WP3 chỉ thêm *cách review*, không thêm rule nghiệp vụ |
| File bị xóa | **không có** |
| Thư mục layout | **không restructure/move/rename** |

---

# PART D — WP5: BASELINE & CHECKPOINT

## D.1 Baseline trước WP

| Item | Value |
|---|---|
| Branch | `feat/apa-101-impl-improvements` |
| Commit (trước WP3) | `3cd40e6e` — P3 financial control kit |
| `vue-tsc --noEmit` | exit 0 |
| `vitest` | 1309/1309 pass (78 files) |
| `vite build` | **FAIL** — `views/sec/001/a/index.vue:173` "Invalid end tag" (pre-existing) |
| SPEC validation | 87 SPEC — PASS 82 / FAIL 5 (pre-existing) |
| Screens with review record | **0 / 87** |

## D.2 Build fix (ngoài WP, thực hiện trước WP1 theo yêu cầu)

**Root cause:** `sec/001/a/index.vue` có **1 thẻ `</div>` thừa** (28 `<div>` vs 29 `</div>`).
Dòng 173 đóng nhầm `<screen-template>`, đẩy toast container xuống depth −1.

**Fix:** bỏ thẻ `</div>` thừa tại dòng 173, khôi phục cấu trúc đúng — khối toast là
**sibling** của `.sec001`, đóng trước `</screen-template>` (khớp `sec/003/a/index.vue`).

**Kết quả:**

| Check | Before | After |
|---|---|---|
| `npm run build` (`vue-tsc --noEmit && vite build`) | FAIL — Invalid end tag | **PASS — built in 7.91s** |
| `vitest` | 1309/1309 | **1309/1309** (78 files) — không hồi quy |
| SPEC validation | 82 PASS / 5 FAIL | **82 PASS / 5 FAIL** — không hồi quy |

> **Ghi chú phạm vi:** `screens/prototype/` là generated runtime ("regenerate, do not
> hand-edit"). Lần này sửa **tay** vì: (a) lỗi làm **production build không chạy được**,
> (b) không có generator nào trong repo ghi `src/views/**` (đã kiểm tra: `scripts/*.cjs|mjs`
> chỉ chạm specs/i18n notes/matrix rows), (c) fix là **bỏ 1 dòng thừa**, không đổi hành
> vi, không đổi layout. Đây là ngoại lệ đã ghi nhận, cần được đưa vào backlog của
> generator/spec để không tái diễn.

## D.3 File đã sửa bởi WP3

| File | Loại | Nội dung |
|---|---|---|
| `.claude/screens/SCREEN_MASTER/audit/WORKFLOW_DESIGN_REVIEW_AUDIT.md` | **tạo mới** | WP1 audit + WP2 mapping + WP4 consistency + WP5 baseline |
| `.claude/screens/SCREEN_MASTER/review/TEMPLATES/SCREEN_DESIGN_REVIEW_CHECKLIST.md` | **tạo mới** | Template 1 — 8 nhóm tiêu chí |
| `.claude/screens/SCREEN_MASTER/review/TEMPLATES/COMPONENT_INTERACTION_REVIEW_MATRIX.md` | **tạo mới** | Template 2 — 4 nhóm A/B/C/D + coverage declaration |
| `.claude/screens/SCREEN_MASTER/review/TEMPLATES/SCREEN_DESIGN_CRITIQUE_REPORT.md` | **tạo mới** | Template 3 — vòng phản biện 10 bước |
| `.claude/screens/SCREEN_MASTER/review/TEMPLATES/SCREEN_ACCEPTANCE_EVIDENCE.md` | **tạo mới** | Template 4 — bằng chứng nghiệm thu |
| `.claude/screens/SCREEN_MASTER/review/UX_UI_ISSUE_REGISTER.md` | **tạo mới** | Register toàn hệ thống |
| `.claude/skills/s5-domain-design/SKILL.md` | sửa | §BA-6 Business Design Review (Step 7bis) + Stop Condition |
| `.claude/skills/s7-screen-design/SKILL.md` | sửa | §4.8 IA Review · §4.9 Financial UX Fit · Stop Condition · references |
| `.claude/skills/s7-screen-design/scripts/validate_spec_structure.py` | sửa | 2 check mới + cờ `--strict-review` |
| `.claude/skills/s7-screen-design/scripts/test_validate_spec_structure.py` | sửa | +8 test cho 2 check mới (15 → 23) |
| `.claude/skills/s10-implementation/SKILL.md` | sửa | §3bis Interaction Verification + Stop Condition |
| `.claude/skills/s12-review-audit/SKILL.md` | sửa | Part 2 (2A–2J) + §36E 6 trạng thái + severity mapping |
| `.claude/skills/s13-evidence-audit/SKILL.md` | sửa | §2bis design-claim cross-check + 3 anti-fabrication rules mới |
| `.claude/work/tasks/SCREEN-MASTER-TASK.md` | sửa | §26.1 mapping · §28 gate table + GATE A–I · §29.1 per-screen acceptance · §27 doc structure |
| `.claude/work/README.md` | sửa | Hard gate **Q9** |
| `.claude/work/tasks/P3-quality-scorecard.md` | sửa | §7.1 Q9 gate + trạng thái 87/87 |
| `.claude/work/tasks/P12-independent-review.md` | sửa | step 11–12 (Q9 verify) + deliverable [I12] |
| `.claude/screens/SCREEN_MASTER/SCREEN_RECONSTRUCTION_ROADMAP.md` | sửa | mục "WP — Design Review integration track" |

**Tổng:** 18 file — 6 tạo mới, 12 sửa. **0 file bị xóa.**

## D.4 Quyết định thiết kế quy trình (design decisions)

| # | Quyết định | Lý do |
|---|---|---|
| 1 | Đánh số track là **WP1–WP5**, không phải `P1–P5` | `P1…P13` (SCREEN-MASTER) và `P1…P12` (production) đã chiếm hai chuỗi; thêm chuỗi thứ ba = va chạm ID. WP là track one-off, đã đóng. |
| 2 | Không tạo Phase "Design" mới | Yêu cầu: tích hợp vào Phase sẵn có, không workflow chồng chéo. |
| 3 | 6 trạng thái nghiệm thu định nghĩa **một lần** ở `s12` §36E | Tránh tạo vocabulary song song; nơi khác tham chiếu. |
| 4 | Severity `CRITICAL/HIGH/MEDIUM/LOW` là **đổi tên** của `P0/P1/P2` | Directive yêu cầu tên này; hệ thống có sẵn P0/P1/P2. Đổi tên kèm ánh xạ 1–1, không nhân bản. |
| 5 | Review record: **1 file/màn**, 4 template; issue: **1 register toàn hệ thống** | Directive: "không tạo bộ tài liệu riêng cho từng màn nếu có thể dùng template thống nhất" + issue phải thấy xuyên màn. |
| 6 | §4.8/§4.9 **advisory** mặc định, binding qua `--strict-review` | Nâng binding ngay sẽ FAIL 87/87 SPEC và biến tiêu chí thành tiếng ồn. Cờ cho phép binding đúng lúc cần. |
| 7 | `LAW.md` / `s7/12` / `s7/15` / `s4` §19.1 **không bị sửa** | Chúng là SoT đã có; tiêu chí mới tham chiếu, không chép lại. |
| 8 | Q9 là **điều kiện vắng mặt**, không phải điểm | Một màn có thể bù điểm kỹ thuật bằng điểm khác — nhưng không thể bù "chưa từng review". |
| 9 | Fix build `sec/001/a` **sửa tay**, có ghi nhận | `src/views/**` là generated runtime, nhưng không generator nào ghi nó; lỗi chặn production build; fix bỏ 1 dòng thừa, không đổi hành vi. Cần đưa vào backlog generator. |
| 10 | Không sửa `uk.fn`/`uk.vue`/`uk.core`, không xóa file, không restructure | Ranh giới bảo vệ §7 của directive + `CLAUDE.md` §2. |

## D.5 Vấn đề chưa giải quyết

| # | Vấn đề | Owner | Hướng xử lý |
|---|---|---|---|
| U-1 | **87/87 màn chưa có review record** — Q9 = FAIL toàn bộ → **WP6 (2026-11-06): 4 pilot DONE** (APA001, ANL001, ACC005, CFN003 — `review/screens/`); Q9 giảm còn **83/87 UNREVIEWED** | P9 (tái thiết kế) | Chấm Q9 lại khi P9 tiến hành; màn bị đụng phải có record trước khi coi là xong. ACC005 = ACCEPT-eligible; CFN003 = REJECT structural (blocked P5, UX-CFN003-01). |
| U-2 | **`sec/001/a` sửa tay trên generated runtime** — có thể tái diễn khi regenerate | Generator owner | Thêm bước validate template vào generator; hiện chưa có generator nào cho `src/views/**`. |
| U-3 | **3 tiêu chí không tự động hóa được** (visual quality · financial-UX fitness · real-world usability) | — | Ghi nhận là giới hạn thật. Có thể dùng `s13` spot-check để tăng độ tin cậy, nhưng không thay thế phán đoán. |
| U-4 | **Màn chưa review có thể bị coi là "đạt"** khi ai đó đọc hồ sơ cũ | — | Đã chặn bằng "no artefact ⇒ no PASS" ở `s12` §36E + `s13` §2bis. Rủi ro còn lại: con người đọc hồ sơ cũ và tưởng màn đã đạt — register §D liệt kê rõ. |
| U-5 | **M-06 / D-01 / D-04 / M-02 / M-03** (decision gates) | User | Chưa đóng — chặn P4 của SCREEN-MASTER chain. Không liên quan WP. |
| U-6 | 5 SPEC fail structural validation (AUTH/001, DAT/007, DAT/200–202) | P9 / registry resync | Pre-existing; nằm trong backlog registry resync. |
| U-7 | **§4.8 IA Review + §4.9 Financial UX Fit chưa có ở 83/87 SPEC** (WP6 pilot = 4/87) | P9 (màn bị đụng) / generator | **WP6 (2026-11-06):** 4 pilot SPEC đã có §4.8/§4.9 (validator `--strict-review` PASS); 83 SPEC còn lại = backlog của chính U-7 (không phải U-2 — U-2 là `sec/001/a` generator fix). `--all` (advisory) vẫn PASS; `--strict-review` FAIL cho 83 màn chưa có §4.8/§4.9. Khi P9 (hoặc generator) chạm màn → bắt buộc thêm §4.8/§4.9 (Q9). Không ép 87/87 ngay (rule D.4 item 6: advisory mặc định, binding qua cờ). |

## D.6 Verification thực sự đã chạy

| Check | Command | Kết quả |
|---|---|---|
| Production build | `npm run build` (trong `screens/prototype`) | **PASS — built in 7.91s** (trước: FAIL) |
| Test suite | `npx vitest run` | **1309 passed / 1309** (78 files) |
| SPEC validation (advisory) | `python validate_spec_structure.py --all` | **87 SPEC — PASS 82 / FAIL 5** (= baseline, không hồi quy) |
| SPEC validation (strict) | `python validate_spec_structure.py --all --strict-review` | 87 SPEC — PASS 0 / FAIL 87 — §4.8 0/87 · §4.9 0/87 |
| Validator unit tests | `python -m pytest test_validate_spec_structure.py -q` | **23 passed** (15 cũ + 8 mới) |

> **Không claim gì chưa chạy.** Build/test/validation đều là output thật của lệnh đã chạy.
> "87/87 chưa review" là **đo được** từ validator, không phải ước lượng.

## D.7 Điều kiện hoàn thành (đối chiếu §9 của directive)

| # | Điều kiện | Trạng thái |
|---|---|---|
| 1 | Toàn bộ Phase hiện tại đã được rà soát | ✅ — §A.1 liệt kê 15+ nguồn đã đọc; cả 3 chuỗi phase (SCREEN-MASTER P1–P13, per-screen s5→s13, production P1–P12) |
| 2 | Đã xác định vị trí tích hợp Design Review | ✅ — §B.2 mapping table |
| 3 | Tiêu chí UX/UI đưa vào đúng Phase | ✅ — §B.2 + WP3 edits (s5/s7/s10/s12/s13 + task docs) |
| 4 | Component-Level Review quy định bắt buộc | ✅ — `s12` §2E + checklist §5 + ma trận 4 nhóm A/B/C/D |
| 5 | Functional Interaction Review được tích hợp | ✅ — `s12` §2F + `s10` §3bis (thực thi, không khai báo) |
| 6 | Có vòng Design Critique & Continuous Improvement | ✅ — `s12` §2I + critique template §5 bắt buộc có nội dung |
| 7 | Gate nghiệm thu phản ánh đầy đủ chất lượng màn hình | ✅ — `SCREEN-MASTER-TASK.md` §28 gate table + §29.1 6 trạng thái + Q9 |
| 8 | Deliverable truy xuất được theo Screen ID | ✅ — `review/screens/{SCREEN_ID}.md` + register khóa theo Screen ID |
| 9 | Không có workflow/Gate chồng chéo | ✅ — §C.2 ownership table + §C.3 10 cặp mâu thuẫn đã kiểm |
| 10 | Không vi phạm phạm vi và quy tắc bảo vệ | ✅ — §C.6; `uk.fn`/`uk.vue`/`uk.core` không đụng; 0 file xóa |

**Điều kiện 1–10: ĐẠT.** Với giới hạn thật đã ghi ở U-3 (3 tiêu chí cố hữu bản chất
không tự động hóa được) và U-1 (87/87 màn chưa review — đúng như thiết kế rollout).
