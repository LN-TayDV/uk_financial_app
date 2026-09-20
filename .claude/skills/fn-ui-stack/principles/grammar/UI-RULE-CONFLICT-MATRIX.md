# UI Rule Conflict Matrix

> Mandatory purification of existing Financial UI rules against UK evidence + Kinjirou.  
> Disposition: **KEEP | REPLACE | MERGE | REMOVE | WEAKEN | STRENGTHEN | UNKNOWN**

Authority when conflict (prompt §23):

```text
L1 User task / business workflow
L2 Observed UK design grammar
L3 Financial UI principles (semantics)
L4 Current project UI constitution (00/12/13…)
L5 Existing implementation
L6 Generic UI assumptions
```

---

## A. Skills / constitutions reviewed

| Artifact | Role |
|----------|------|
| `financial-ui/SKILL.md` | Reasoning loop |
| `constitution/00-simplicity.md` | Kinjirou |
| `01-layout` … `11-accessibility` | Domain rules |
| `12-spatial.md` | SPACE-* |
| `13-relational.md` | REL-* |
| `patterns/*` `anti-patterns/*` `validators/*` | Execution aids |
| `fn-ui/SKILL.md` | Group reconstruct command |
| U0 / U1 shell | Vue/UK shell zoning |
| `10` fill-width / R-fin layouts | Implementation archetypes |

---

## B. Matrix

| ID | Existing rule / idea | Disposition | Rationale |
|----|----------------------|-------------|-----------|
| SIMP-001…010 Kinjirou | One job, minimal set, C1–C4 | **KEEP + STRENGTHEN** | Matches UK task-oriented density; remains L1 ally |
| REL-001…011 Relational | Pairs before placement | **KEEP + MERGE** into Design Grammar | Directly confirmed by UK MD/search/list |
| SPACE-001…015 Spatial | Why here / no leftover | **KEEP + MERGE** | Confirmed; UK adds selection\<detail proportion |
| “UK style” vague copy | Cosmetic UK look | **REMOVE** | Prompt forbids cosmetic UK; grammar replaces |
| Pixel dogma `left=300px` as law | Hard px | **WEAKEN** | UK uses ~280–450 as param; relational rule wins |
| Card-as-default | Cards everywhere | **REMOVE** (already AP) | UK masters are not card dashboards |
| KPI wall default | Metrics first | **REMOVE** | UK almost never; fails SIMP-003 |
| Chart default on finance screens | Always chart | **REMOVE / STRENGTHEN ban** | UK P-UK-011; chart only if business question |
| Tab-per-entity | One tab per bank | **REMOVE** (already banned) | UK tabs = attribute groups |
| Mega-dashboard pattern as default | S1 always | **WEAKEN** | Allowed only for true decision dashboards; not ops MD |
| `10` page max-width 2400 | Fill grid mains | **KEEP** (scoped) | Page chrome; **inner** widths still SPACE-008 |
| Form `width:100%` habit | Stretch forms | **REPLACE** by field-width grammar | UK S-UK-005 |
| Equal CSS grid columns “for balance” | Pretty 1fr 1fr 1fr | **REMOVE** | Conflicts S-UK-001/009 |
| Giant empty detail | Fill page | **REMOVE** (AP-021) | UK keeps rail; empty is compact |
| Current CF implementation as target | Preserve layout | **REMOVE authority** | Invalid baseline; INPUT only |
| U1 shell `#actions` / Teleport | Shell zoning | **KEEP** | Maps to UK `#functions-area` |
| U0 checklist | Edit safety | **KEEP** | Implementation gate, not layout authority |
| financial-ui patterns S1–S12 | Screen types | **MERGE** | Align codes with UK T01–T18 in Grammar |
| Density “above the fold everything” | | **REMOVE** if present | Progressive disclosure UK I-UK-006 |
| Bloomberg/spa chrome | | **REMOVE** | Already banned |
| “Make UI clean/intuitive” prose rules | Vague | **REMOVE** | Non-executable |
| fn-ui group scope | Entry≠scope | **KEEP + STRENGTHEN** | Group consistency = UK shared components spirit |
| Rule accumulation without disposition | | **KEEP process** | This matrix is the disposition log |
| Analytical dashboard pattern | | **WEAKEN** | Use only when PRIMARY job is overview decision |
| Nested table AP | | **KEEP** | UK uses detail tables carefully inside detail |
| Modal overload AP | | **KEEP** | UK uses modals but not modal-everything |
| `constitution/03-grid` arbitrary | | **MERGE** | Subordinate to relational spatial grammar |
| Research docs inventory/evolution | | **KEEP** | Process SoT; Grammar is design SoT |

---

## C. Consolidation actions (executed)

1. **New design authority:** `grammar/FINANCIAL-UI-DESIGN-GRAMMAR.md`  
2. **UK evidence pack:** inventory / pattern / spatial / interaction (this folder)  
3. **Quality gate:** `UI-REFACTOR-QUALITY-GATE.md`  
4. **`Skill(fn-ui-stack)` + `Skill(fn-ui-stack)`** rewired to **mandate** the Grammar before U0/U1 implementation  
5. Legacy `01–13` remain as **detail annex**; on conflict, Grammar wins (except L1 task + U1 shell zoning)

---

## D. Explicit REMOVE list (do not cite as authority)

- “Apply UK style” without pattern ID  
- Arbitrary percentage splits (20/80, 30/70) without relational justification  
- Dashboard template as default for every Main  
- Chart/KPI because data exists  
- Preserving existing DOM because it compiles  
- Pixel-only rules without WHEN/WHY/ANTI  

---

## E. STRENGTHEN list

- Design-from-zero before compare-to-current (`/fn-ui`)  
- Selection ↔ detail coupling tests  
- Chart removal default  
- Group-level spatial consistency  
- Executable rule format (WHAT/WHEN/WHERE/WHY/HOW/WHEN NOT/ANTI/VALIDATION)
