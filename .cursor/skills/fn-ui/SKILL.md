---
name: fn-ui
description: >-
  /fn-ui Group-wide refactor via UK UI Grammar Engine. Never CSS polish.
  Requires UK-VIEW-COVERAGE (NOT_ANALYZED=0) before claiming UK learned.
  Phases 1 E2: discovery→UK→grammar→rules→group model→refactor→audit→lint.
  Use for /fn-ui, làm lại màn, group refactor.
---

# `/fn-ui`  EUK UI Grammar ↁEFinancial Group Refactor

Read `.cursor/LAW.md` first. Do not load FINAL-UI-CONSTITUTION / archive 15 mdc / financial-ui constitution 01 E3 unless a step names ONE file. Reconstruct group only  Enot daily CSS polish (`/fn-fix`).

> **XXXX / GROUP = entry to entire Functional Group  Enot one screen.**  
> **SOLE AUTHORITY (layout):** `.cursor/docs/ui-governance/FINAL-UI-CONSTITUTION.md` v2 (Layers 1 E)  
> **CORE cards:** `.cursor/docs/ui-governance/CORE-RULES.md` · **A–M:** `.cursor/docs/ui-governance/UK-ARCHETYPE-MAP.md`  
> **L2 Grammar:** `.cursor/docs/ui-grammar/` · **Coverage:** `.cursor/docs/ui-grammar/UK-VIEW-COVERAGE.md`  
> **L1:** `constitution/00` · `13` · `12` · **Procedure:** `Skill(financial-ui-grammar-engine)` · this skill  
> **Test case ≠ SoT:** Dòng tiền / any group validates; UK is evidence.  
> **Most important:** DO NOT DESIGN FROM EXISTING CODE. Stop only when every important placement is explained.

## Absolute gate  EUK claims

```text
FORBIDDEN: "I analyzed UK" without .cursor/docs/ui-grammar/UK-VIEW-COVERAGE.md
FORBIDDEN: NOT_ANALYZED > 0 when claiming corpus covered
FORBIDDEN: "Applied UK" without UK Pattern ↁERule ↁEScreen ↁEComponent ↁEDecision
FORBIDDEN: "Improved UI" without Before/After/Reason/Evidence/Rule/Visual Audit
```

Coverage SoT: `.cursor/docs/ui-grammar/UK-VIEW-COVERAGE.md` (+ `_coverage-raw.csv`).  
Governance: `.cursor/docs/ui-governance/FINAL-UI-CONSTITUTION.md`.  
Grammar library: `.cursor/docs/ui-grammar/*` (L2). Engine/Design-Grammar files = **DERIVED**  Edo not treat as competing SoT.

---

# EXECUTION ORDER (mandatory)

**TUYềE ĐỐI KHÔNG** bắt đầu bằng sửa HTML/CSS.

```text
PHASE 1   EDISCOVERY          Scan toàn bềEGROUP (all screens)
PHASE 2   EUK LEARNING        Verify/update UK-VIEW-COVERAGE; match patterns by interaction
PHASE 3   EGRAMMAR EXTRACTION Apply .cursor/docs/ui-grammar/* (not style tokens)
PHASE 4   ERULE CONFLICT      vs project rules ↁEKEEP/UPDATE/REPLACE/REMOVE/MERGE
PHASE 5   ERULE UPDATE        Write changes to grammar / rule-evolution
PHASE 6   EGROUP LAYOUT MODEL Shared axes: nav/filter/table/detail/action
PHASE 7   ESCREEN REFACTOR    Every screen (not first / easiest / representative-only)
PHASE 8   EVISUAL AUDIT       Per screen + reading order + lint
PHASE 9   ECROSS-SCREEN AUDIT Group consistency
PHASE 10  ESECOND PASS        ≥3 layout defects found & fixed; re-audit
PHASE 11  EFINAL LINT         UI-LAYOUT-LINT.md LAYOUT-001…020
PHASE 12  EFINAL REPORT       DONE only if checklist complete
```

Before Phase 7 code: **UI-DECISION.md** (≥3 layouts scored) + SCREEN LAYOUT PLAN.

---

## MANDATORY  EUI Information & Layout Grammar

> Load: `SEMANTIC-REGION-GRAMMAR.md` · `TABLE-GRAMMAR.md` · `MESSAGE-GRAMMAR.md` · CORE `UI-IA-002` · `UI-FLOW-001` · `UI-TBL-002/003` · `UI-MSG-002` · `UI-ACT-003`.  
> **GLOBAL**  Enot Dòng tiền–only.

### Học layout relationship  Ekhông học skin

```text
HỎI: UK giải quyết cùng loại thông tin + quan hềEbằng layout nào?
CẤM: copy màu / radius / card vì “giống UK E
CẤM: thêm panel/card/bo góc đềE“làm đẹp E
```

### UK reading order

```text
Page Header ↁEFunction Area ↁEInput/Setting ↁEStatus/Warning
  ↁEKey Information ↁEView Switch ↁETable/Detail ↁESupporting
```

### Design order (cấm đảo ngược)

```text
USER TASK ↁEINFORMATION HIERARCHY ↁELAYOUT ↁESEMANTIC REGION ↁECOMPONENT ↁECSS
```

**CẤM:** COMPONENT ↁEghép ↁEcontainer ↁEspacing ↁEscreen.

### Classify every component (one role)

`INFORMATION | INPUT | SETTING | ACTION | RESULT | DETAIL | NAVIGATION`

Do not flat-pack different roles on one plane because space remains.

### Control vs Result

Group INPUT/SETTING by **spacing + hierarchy**  Enot decorative cards.  
RESULT is not mixed into the control row as a peer blob.

### Function Area  EButton & Link Placement (UI-ACT-003)

```text
Function Area
┌──────────────────────────────────────────────────────────────━E
━E[Primary]  [Secondary]  [Secondary]   link · link            ━E
└──────────────────────────────────────────────────────────────━E
     └──── main + support = ONE cluster (gap) ────━E
```

- Main buttons first, consistent **gap** (container  Enot random margin).  
- Supporting links **immediately after** main  Enever between main buttons, never `margin-left: auto` orphan at chrome edge.  
- Sibling screens ↁEtop nav / one support link  E**not** footer “Nhóm: Eunder table.  
- Markup: `.fn-actions` > `.fn-actions__main` + `.fn-actions__support`.  
- **Evaluate:** user must spot Function Area vs Input vs Information vs Result vs Supporting  Enot “looks pretty E

### Warning / Alert  ECSS Isolation (UI-MSG-002)

```text
Warning
┌──────────────────────────────────────────────────────────────━E
━E ⚠   Message…                                          ÁE   ━E
└──────────────────────────────────────────────────────────────━E
```

- **Shared Component > Page CSS** (Constitution **P-SHARED**). Page must not override Warning structure (`display`/`position`/`flex`/`line-height`/`height`/…).  
- Layout owned by `NtsNotification` (icon | flex message | close). In-page must **not** use `#operation-info`.  
- Need different behavior ↁEgrammar **variant**, not page CSS.  
- Cascade root cause first; one-screen-only fix = FAIL.  
- Test: full-width · MD/detail · panel · beside peers · long message.  
- Grammar: `.cursor/docs/ui-grammar/MESSAGE-GRAMMAR.md`.

### Table columns (FAIL if equal vanity split)

Width from content/importance  E**never** `25%×n` / equal flex unless matrix semantics (e.g. B03 years).  
Align: text left · amount/number right.

### Visual audit before DONE

```text
[ ] 3s purpose clear
[ ] Roles / hierarchy clear (Info≠Input≠Setting≠Result)
[ ] Action has owner
[ ] Result prominence correct
[ ] Table scannable · column widths content-based · numeric align
[ ] No equal-width columns without need
[ ] No decorative card/box-for-everything
[ ] No meaningless whitespace / leftover placement
[ ] Alert compact + aligned · no page CSS reshape (UI-MSG-002) · multi-context OK
[ ] Reading flow natural · group-consistent
```

Any FAIL ↁEnot DONE ↁEfix ↁEre-review.

---

## Current UI = SAI until proven otherwise

Ask the 10 questions (need? space? hierarchy? position? group? neighbor? below vs side? load? 3 Es clarity? primary task?).  
Do not protect layout because code/HTML/components/logic exist or “still runs E

---

## Group contract

`/fn-ui Dòng tiền` ↁEinventory **all** screens in group ↁErefactor **all** ↁEcross-screen grammar.  
Not: first screen · representative · easiest.

Same interaction pattern ↁEconsistent filter/table/detail/action placement unless documented UX exception.

---

## Relationship patterns (not rigid templates)

`Table↔Detail` · `Table↔Chart` · `List↔Detail` · `Filter→Data→Decision`  Echoose case A–E / PRIMARY-SUPPORTING per task.

---

## DONE checklist (every screen + group)

```text
[ ] Business logic preserved
[ ] UI hierarchy clear · primary task obvious · reading order written
[ ] Layout follows grammar · positions/widths/heights/spacing justified
[ ] Table/chart/detail relationships correct
[ ] Toolbar not overloaded · no unnecessary whitespace/components
[ ] No layout-by-available-space · no arbitrary positioning
[ ] UK pattern cited where used · Financial rules applied
[ ] Group consistency checked
[ ] Visual audit + second-pass completed
[ ] LAYOUT lint clean (or exceptions documented)
```

Self-criticism: 5s understand? where look? where click? too much read/eye travel? wrong sizes? competing actions? leftover code-only components? meaningless whitespace?  
YES/MAYBE/UNCLEAR ↁEnot DONE.

---

## Superficial compliance = FAILURE

Color-only · CSS without hierarchy change · resize without relationship · beauty cards · air whitespace · sampled UK · long report no evidence · “current OK Ewithout proof · first screen only.

---

## Deliverables

1. Code  Eall in-scope group screens  
2. `UI-DECISION.md` per family/screen  
3. `reports/<group>-GROUP-UI-REFACTOR-REPORT.md` with Before/After/Reason/Evidence/Rule + scores  
4. Grammar updates if new/conflict  
5. Lint results  

### Bind order

```text
fn-ui Phases 1 E2
  ↁE.cursor/docs/ui-governance/FINAL-UI-CONSTITUTION.md   (L0 SoT)
  ↁEL1 00/13/12
  ↁE.cursor/docs/ui-grammar/* + UK-VIEW-COVERAGE
  ↁEL4 patterns/anti · L5 lint
  ↁEL6 engine procedure · U0/U1
```
