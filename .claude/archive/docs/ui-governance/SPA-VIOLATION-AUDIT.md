# SPA VIOLATION AUDIT — Reverse-test of UI Grammar

> Date: 2026-08-07 · SoT: `FINAL-UI-CONSTITUTION` v2 + `CORE-RULES.md`  
> Scope: Financial Vue `uk.fn/**/view/**` (**81** `index.vue`) — **not** “fix CF only”.  
> CF (Dòng tiền) = **test case** after prior `/fn-ui`; other groups show systemic drift.

UK evidence baseline: focus MD/TABLE/FORM patterns **200/202** screens with **no** `card` token.

---

## 1. Method

1. Map each CORE rule → observable signals in Vue.  
2. Count hits by Functional Group.  
3. Classify: **FAIL** · **WARN** · **PASS** · **N/A**.  
4. Decide rule fate: KEEP · REFINE · MERGE · DEMOTE (no rule spam).

---

## 2. Systemic findings

| Rule | Finding | Groups / evidence | Severity |
|------|---------|-------------------|----------|
| **UI-LAYOUT-002** Structure≠container | Decorative `*-a-card` section wrappers | **cfo** ~83 hits · **apar** ~9 · others rare | **FAIL fleet** |
| **UI-LAYOUT-001** TD direct | Some analysis screens stack carded sections instead of MD/table relationship | cfo/004–011, apar/002–003 | FAIL / WARN |
| **UI-IA-001** Flattened info | Multi-card pages with equal-weight titles (metrics, checklists, tables) | cfo/005,006,009 | FAIL |
| **UI-CHART-001** | Charts/heatmaps often co-equal with tables inside cards | cfo/004,008 | WARN |
| **UI-HUB-001** | Risk of KPI walls on CFO modules | cfo/* | WARN |
| **UI-ACT-001** | `#actions` present (~68) — generally OK shell | most groups | PASS shell |
| **UI-NAV-001** | CF journey demoted from `#actions` after `/fn-ui` | cf/* | PASS (test case) |
| **UI-MD-001** | `app-master-detail-layout` used in SET/MD screens | cf/101–102, others | PASS where used |
| **UI-SRCH-001** | Mixed; some dead filter buttons removed in CF | cf SET PASS; audit others on `/fn-ui` | WARN |
| **UI-MSG-001** | Banner/alert components exist; watch giant blocks | cf/002,004 | WARN watch |
| **UI-EMPTY-001** | CF moved to `cf-group-empty`; CFO empty still carded | cfo/* | WARN |
| **UI-SHELL-001** | `app-page-layout` + `#actions` | fleet | PASS |

---

## 3. Group scorecard (layout grammar readiness)

| Group | Card-wall risk | MD readiness | Notes |
|-------|----------------|--------------|-------|
| **cf** (Dòng tiền) | Low after `/fn-ui` | Good | **Test case PASS** for journey/actions/chart progressive — not the SoT |
| **cfo** | **Critical** | Weak | Primary target for next `/fn-ui CFO` |
| **apar** | High | Mixed | Carded trend/aging sections |
| **gov / data / form / sys** | Lower | Mixed | Prefer form/MD shell; still audit density |
| **home / func** | Low | N/A | Entry |

---

## 4. Concrete anti-patterns observed (SPA)

```text
FAIL — Outer/section cards as default content chrome
  cfo/**/a/*  (*-a-card + *-a-card-title)
  apar/002, apar/003

FAIL — Equal stacked “cards” = flattened IA
  Multiple h3 card titles competing as primaries

WARN — Chart/table without PRIMARY declaration
  Analysis screens treating both as peers inside cards

PASS — Page action slot exists
  app-page-layout #actions

PASS (CF test) — Journey utility strip; progressive chart on B03
```

---

## 5. Rule reverse-test (are rules good?)

| Question | Result |
|----------|--------|
| Any rule only fits Dòng tiền? | **No** — CORE cards are UK-general; CF journey is PROJECT Applicability on UI-NAV-001 |
| Contradictions? | Prior SoT conflicts resolved in v1; v2 aligns Layer 1–7 with CORE |
| Too vague? | Operationalized via WHEN/MUST cards |
| Too specific / rigid? | Geometry kept as intent; px demoted |
| Missing? | Scroll ownership, loading region — **GAP notes**, not new L0 flood (`RULE-GAPS.md`) |
| Too many? | **16 CORE cards** — small set; grammar files hold detail |

**Disposition:** KEEP all 16 CORE · no ADD this pass · MERGE narrative duplicates into CORE pointers.

---

## 6. Required actions (governance → later `/fn-ui`)

| Priority | Action | Command |
|----------|--------|---------|
| P0 | Stop treating CF as the only standard | Use Constitution + CORE |
| P1 | `/fn-ui` on **CFO** group — REMOVE decorative cards; restructure IA | `/fn-ui CFO` (or group label) |
| P2 | `/fn-ui` on **APAR** | same |
| P3 | Per-screen lint LAYOUT-013 on every edit | Phase 11 |

**This audit does not edit Vue** (governance mode).

---

## 7. Success criterion for grammar

When `/fn-ui` receives a **new** screen, agent can derive without re-prompt:

- archetype A–M  
- table vs detail vs form  
- container yes/no  
- action scope placement  
- what to REMOVE  
- spacing axes  

…from **Constitution + CORE-RULES + UK coverage** alone.
