# TOOLBAR-GRAMMAR / Function Area

UK: `#functions-area` ~404 · `proceed` ~373 · danger separate · export/utility · goback/goout at edge.

Formal cards: **UI-ACT-001** · **UI-ACT-002** · **UI-ACT-003**.

---

## Function Area layout (MANDATORY — GLOBAL)

```text
Function Area (#functions-area / #actions)
┌──────────────────────────────────────────────────────────────┐
│ [Primary]  [Secondary]  [Secondary]   link · link            │
└──────────────────────────────────────────────────────────────┘
     └──── main + support = ONE cluster (gap) ────┘
```

| Zone | Contains | Rule |
|------|----------|------|
| **Main** | Primary · Secondary · Danger | One cluster; **consistent gap**; no random margins |
| **Support** | Settings · Explain · Detail · Excel · sibling Main link | **Immediately after** main (same row, gap) — **not** `margin-left: auto` to chrome edge |

### Hierarchy

| Class | Visual | Placement |
|-------|--------|-----------|
| PRIMARY | `variant="primary"` / proceed | First in main cluster |
| SECONDARY | normal button | After primary, same gap |
| DANGER | `variant="danger"` | In main cluster but distinct; enable-gated |
| SUPPORTING LINK | link / text action | Right after main cluster (same Function Area) |
| NAV (group siblings) | top nav / one support link | **Not** footer journey under table |

### MUST

1. Group function buttons into **one** Function Area cluster — not scattered in content.  
2. Consistent gap between main buttons (container gap — **not** per-button random margin).  
3. Supporting links → **after** main cluster, same row, still one readable band (no orphan at viewport edge).  
4. Decide **action group** before placement.  
5. Use layout container: `.fn-actions` → `.fn-actions__main` + `.fn-actions__support`.

### MUST NOT

- Scatter buttons through content “where space remains”.  
- Insert supporting links **between** primary/secondary buttons.  
- Push support to the far chrome edge with `margin-left: auto` while body is narrower (orphan link).  
- Hide sibling-screen navigation in a footer “Nhóm:” under the primary table.  
- Evaluate success as “looks pretty” or “has enough components”.

### Evaluation (acceptance)

User must recognize immediately:

```text
Function Area | Input/Setting | Information | Result | Supporting action
```

If unclear → FAIL (not a CSS polish issue).

---

## Ownership reminder

- Page mutations → Function Area  
- Field / selection / detail local → near object (UI-ACT-001)  
- Group / sibling screens → top nav subgroup or one `#actions` support link — **not** footer under primary result

## Forbidden legacy patterns

3 equal primaries · Save buried in card footer while Export floats randomly · Delete adjacent to Save with same weight · supporting link wedged between Save and Run · `margin-left: auto` orphan support · footer “Nhóm:” sibling journey.
