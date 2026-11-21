# CURRENT — Where Finora is right now (glance + resume)

> **Purpose of this file:** the single *entry point* a new Claude session reads first
> to know **where the project is, what's done, what's next, and how to resume** —
> without re-reading the whole repo. It is a *pointer + status-at-a-glance*, NOT a
> second state record. The detailed task state of record lives in
> [`work/STATUS.md`](work/STATUS.md). **If they disagree, `work/STATUS.md` wins** and
> this file is stale — fix this file, don't trust it.
>
> Last reconciled: 2026-11-12 (file-hygiene pass). Encoding: UTF-8.

---

## 1. One-line status

The Claude operating system (`.claude/`) is a single coherent state system.
**Finora application work is in the P1→P12 pipeline:** P1–P8 done, **P9 (gap closure)
is the live work**, and **P10 (controlled promotion) is gated on user approval.**
No production code is promoted without the user's explicit `OK PROMOTE TO PRODUCTION`.

---

## 2. How to resume a session (read in this order)

1. **This file** (`CURRENT.md`) — what's next.
2. **[`work/STATUS.md`](work/STATUS.md)** — the task state of record (P1–P12 + BR-01…BR-07).
3. **The next actionable task file** in [`work/tasks/`](work/tasks/) that STATUS.md points to.
4. Its **evidence** in [`work/evidence/`](work/evidence/) (or `work/evidence/book-research/`).
5. `git status` + `git log --oneline -8` to see uncommitted work before changing anything.

Do **not** re-run audits that already have PASS evidence. Read the evidence file;
if its source + freshness are still valid, reuse it (anti-repeat rule, §5).

---

## 3. Status board (summary — full detail in STATUS.md)

| Track | State | Note |
|---|---|---|
| P1 Discovery | DONE | evidence `FIN-P01-discovery.md` (under `work/evidence/`) |
| P2 Domain audit (86 screens) | DONE | `P02-audit-domains.md` — actual depth 37/36/13 |
| P3 Quality scorecard (90% gate) | DONE | `P03-quality-scorecard.md` — 0 promotion-ready, max 68.8% |
| P4 Shared component map | DONE | `P04-shared-component-integration.md` |
| P5 Formula engine & provenance | DONE (partial) | `P05-formula-engine.md`; FormulaCatalog not located in current tree |
| P6 Backend & API | DONE | `P06-backend-api-integration.md` (restored 2026-11-04) |
| P7 Real data / lineage | DONE | `P07-data-realness.md` (restored 2026-11-04) |
| P8 MathML presentation | DONE | `P08-mathml-presentation.md` (restored 2026-11-04) |
| P9 Gap closure (screens) | **IN_PROGRESS** | evidence `P09-gap-closure.md`; vitest 1218/1218 PASS; G1 still 0 |
| P10 Controlled promotion | **AWAITING APPROVAL** | blocked on `OK PROMOTE TO PRODUCTION` |
| P11 Regression / integration | BLOCKED | waits P10 |
| P12 Independent review / release | BLOCKED | waits P11 |
| BR-01…BR-07 Book research | DONE | independent track; results feed P5/P9/P2; no production edits |
| WP1–WP5 Design review integration | DONE | 2026-11-05 — added hard gate **Q9**, §4.8/§4.9 SPEC |
| WP6 Design review pilot (4 screens) | DONE | 2026-11-06 — 83/87 screens still UNREVIEWED |

**Next executable:** **P9 gap-closure** (the live work) — raise screens to ≥90% + all hard
gates (incl. Q9) so P10 has ≥5 promotion candidates. P10 itself stays gated.

---

## 4. The single source of truth for each concern

| Concern | Authority | Path |
|---|---|---|
| Task / phase state | `work/STATUS.md` | `work/STATUS.md` |
| Gates & dependency unlock | `work/CHECKPOINT.md` (points to STATUS.md) | `work/CHECKPOINT.md` |
| Dependency graph + hard gates | `work/ROADMAP.md` | `work/ROADMAP.md` |
| Workflow guide / run order | `work/README.md` | `work/README.md` |
| Individual task definitions | `work/tasks/P*.md`, `work/tasks/BR-0*.md` | `work/tasks/` |
| Evidence (per phase) | `work/evidence/` | `work/evidence/` |
| Routing / ownership / precedence | `governance/fn-router.md` §1–§7 | `governance/` |
| Read policy / runtime SoT / dev cmds / hard screen-edit laws | `governance/AGENTS.md` | `governance/` |
| UI law (Lane C) | `governance/LAW.md` | `governance/` |
| Business architecture SoT | `skills/s4-investment-architecture/` | `skills/` |
| Domain design SoT | `skills/s5-domain-design/` | `skills/` |
| Screen/UI design SoT | `skills/s7-screen-design/` | `skills/` |
| DDD decision framework | `archive/docs/ddd/DDD-DECISION-FRAMEWORK.md` | `archive/` |
| Screen registry (runtime SoT) | `ProgramsManager` (`_PROGRAMS`) — `programs.json` **không tồn tại** | `uk.core/application/web/navigation/programs/` |

If two files give different answers, this table decides who wins. There must be
**exactly one** owner per concern. When you find a second source claiming the same
concern, fold it into the owner and leave a one-line pointer.

---

## 5. Anti-repeat / anti-audit-loop rules (binding)

1. Check current state → identify the *specific* missing work → read only what's
   needed → make the change → test → update state + evidence → move on.
2. **Do not** re-run an audit that already has PASS evidence. Re-read evidence; reuse
   it if its source references are still valid and not stale.
3. Only re-enter research when a new fact, new error, or new dependency actually
   changes a prior decision.
4. Every task carries: objective · input · dependency · expected output · acceptance
   criteria · verification method · current status. A task is not "done" because a
   document was written — it's done when the artifact exists and is verified.
5. Never upgrade DERIVED / FINANCIAL_REFERENCE / MOCK / UNVERIFIED to VERIFIED.
   Classification labels are tracked in `work/evidence/` (see `evidence-registry.md`).

---

## 6. Known integrity gaps (recorded, not papered over)

**Closed 2026-11-12 (file-hygiene pass):**

- ✅ **P6 / P7 / P8 evidence restored** — all three exist on disk at
  `work/evidence/P0{6,7,8}-*.md` (restored 2026-11-04 from `git show d8e200e2~1:`).
- ✅ **`CHECKPOINT.md` UTF-8** — was Windows-1252/Shift-JIS; now clean UTF-8.
- ✅ **`work/ROADMAP.md` mojibake** — "mục錄" → "mục lục"; `P04`/`P05` reconciled to DONE.
- ✅ **`evidence/P10-controlled-promotion.md` mojibake** — 27 destroyed em/en-dashes
  (U+FFFD) repaired to `—`/`–`/`→`.
- ✅ **`tasks/master-audit-task.md`** — restored as redirect stub (was deleted while
  `SCREEN-MASTER-TASK.md` still claimed it existed).
- ✅ **`STATUS.md` BOM** — stripped; now no BOM.
- ✅ **Stray junk removed + gitignored** — `d1.txt`, `d3.txt`, `divs.txt`,
  `prototype/src/null`, `prototype/src/layouts/null` (PowerShell `>` redirection
  accidents from 2026-11-07; content was dump output of `sec001` div structure).
- ✅ **`00-shared-contract.md` dangling reference** — removed from `README.md`,
  `ROADMAP.md`, `tasks/P12-independent-review.md` (file does not exist in this checkout).

**Still open (recorded, not silently dropped):**

- **`work/evidence/P04-screen-architecture.md` is unregistered** in `README`/`ROADMAP`
  structure diagrams. It belongs to the `SCREEN-MASTER-TASK` chain, not P1–P12.
  Documented in `STATUS.md` "two different P4" note.
- **5 book extract `.txt` files are not strict UTF-8** (`BENNINGA5`, `ELTON9`,
  `GT-notes`, `HARRIS`, `TSAY638`) — raw `pdftotext` output with embedded high bytes.
  They are input artifacts only (read by BR-02 traces); not re-encoded to avoid
  invalidating page-level citations.
- **`diagnostics/task-list.txt` is UTF-16LE with BOM** — 12-line inventory of `tasks/`.
  Harmless but inconsistent; convert to UTF-8 if touched.
- **`.claude/work/CONTEXT_MAP.md` and `DOMAIN_INDEX.md` are screen-specific / index
  documents**, not part of the P-system state. Both accurate as of 2026-11-04; keep.
- **`tmp_gen_screenmap.py` lives in `work/`** — one-off generator for
  `SCREEN_MASTER/review/screens/SCREEN_ID_MAP.md`. Not a task artifact; move to
  `work/diagnostics/` if touched.

**Archived / superseded (do not resurrect):**

- **Stale top-level fragments** (`MASTER_TODO.md`, `SCREEN_AUDIT_MANIFEST.md`,
  `finora-progress.md`, `finora-fix-numeric.py`) → `archive/history/`.
  `STRUCTURE.md` (factually wrong) removed (was untracked).
- **Superseded skills** `s6-domain-design-ddd`, `s8-spec-authoring`,
  `s14-kilo-prototype-driver`, `s15-kilo-task-driver` → `archive/skills-superseded/`.
  Active skills are `s1,s2,s3,s4,s5,s7,s9,s10,s11,s12,s13-evidence-audit`.
- **Legacy pipeline** `workflows/step1…step6` + `workflows/work` → `archive/pipelines/old-workflows/`.
- **`kilo-tasks/` (T01–T12)** — no longer in this checkout; only in `.claude/worktrees/*`.

---

## 7. Boundaries (do not cross without explicit approval)

- **`.claude/screens/`** = tree layout protected. No move/rename/delete.
  In-place spec edits (`SPEC.md`/`domain/`/`entity/`/`i18n/`/HTML mock) allowed
  when evidence-gated (BR `evidence_id` / FormulaCatalog `#ID` / user directive) —
  see `CLAUDE.md` §2 (rule change 2026-11-04). `REGISTRY.md` + `prototype/` stay read-only.
- **Production** (`uk.fn/fn.web/view/`, promotion) = gated on user `OK PROMOTE TO PRODUCTION`.
  Dev in `uk.fn`/`uk.vue`/`uk.core` is allowed in-repo; promotion/deploy is not.
- **Irreversible** data/DB/prod actions = never without the user.
- Risky change set → make a git checkpoint first; never overwrite the user's uncommitted work.
- `archive/` = reference only; it never overrides `LAW.md` / the active skills.

---

## 8. What's next (concrete, in order)

1. **P9 gap-closure** — continue raising screens toward ≥90% + Q1–Q9 + test + not SHELL.
   P9 needs **≥5 promotion candidates** before P10 can open. Currently **G1 = 0**.
2. **P10** — when P9 has ≥5 candidates: prepare promotion diff proposal + rollback plan,
   then **stop for user approval** before writing to `uk.fn/fn.web/view/`.
3. **P11** (regression) → **P12** (release readiness).

Each step is a vertical slice with its own task file in `work/tasks/`.
Pick the one STATUS.md marks as the next READY phase.
