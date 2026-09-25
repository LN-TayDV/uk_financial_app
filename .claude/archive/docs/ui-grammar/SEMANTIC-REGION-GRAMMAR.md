# SEMANTIC-REGION-GRAMMAR

> **GLOBAL** (not group-specific). Authority: Constitution L2 · cards `UI-IA-002` · `UI-FLOW-001`.  
> Consumed by every `/fn-ui` run **before** placing components.

---

## Canonical reading order (UK layout relationship)

```text
Page Header
  → Action / Function Area (#actions → #functions-area)
  → Input / Setting (control)
  → Status / Warning
  → Key Information
  → View Switch
  → Table / Detail / Primary Result
  → Explanation / Supporting
```

Separate regions with **spacing + typography**, not decorative cards/borders.  
Ask: *“UK solves this information relationship with which layout?”* — not *“which UK widget looks similar?”*

---

## Absolute design order (FORBIDDEN to reverse)

```text
USER TASK
  → INFORMATION HIERARCHY
  → LAYOUT
  → SEMANTIC REGION
  → COMPONENT
  → CSS
```

**FORBIDDEN:**

```text
COMPONENT → GHÉP → CONTAINER → SPACING → SCREEN
```

---

## Semantic roles (exactly one per component)

| Role | Examples | NOT |
|------|----------|-----|
| **INFORMATION** | purpose, status, KPI, alert, context, description | editable fields |
| **INPUT** | date, select, text, search, filter | page Save |
| **SETTING** | scenario, mode, option, parameter, configuration | result table |
| **ACTION** | create, save, refresh, export, execute, edit, delete | labels |
| **RESULT** | table, chart, summary, calculated primary | filters |
| **DETAIL** | selected-row inspect/edit, supporting of selection | page chrome |
| **NAVIGATION** | tab, mode switch, journey links | mutations of data |

Do **not** place different roles adjacent on one flat plane only because they “fit on a row”.

---

## Canonical flow (show only tiers the task needs)

```text
INFORMATION
  → INPUT / FILTER
  → SETTING / CONFIGURATION
  → PRIMARY RESULT
  → DETAIL / SUPPORTING
  → ACTION (by ownership — may also sit on page strip)
```

Not every screen needs every tier. Omit unused tiers.

---

## Reading order (priority #1)

User must understand in ~3s:

```text
① Purpose
② Scope / status
③ What to enter / choose
④ What action to take (owned)
⑤ Where is the primary result
⑥ What else can I inspect
```

Eye path FAIL if: left→right→up→down→hunt button→back to table.

---

## Control vs Result

```text
        USER TASK
            │
   ┌────────┴────────┐
   │                 │
CONTROL            RESULT
Input / Setting    Table / Chart / Detail
   │                 │
Action (owned)     Supporting info
```

Group CONTROL by **alignment · spacing · heading · row** — prefer over border/card/background.

---

## INFORMATION ≠ INPUT ≠ SETTING ≠ RESULT

Flat stacks like:

```text
[Kỳ] [Kịch bản] [Alert]
[KPI][KPI][KPI]
[Mode] … [Table] [Explanation]
```

without hierarchy = **FAIL** (UI-IA-001 / UI-IA-002).

---

## Visual audit (mandatory before DONE)

See `/fn-ui` skill § Mandatory Visual Audit — includes column width, numeric align, no box-for-everything, 3-second purpose test.
