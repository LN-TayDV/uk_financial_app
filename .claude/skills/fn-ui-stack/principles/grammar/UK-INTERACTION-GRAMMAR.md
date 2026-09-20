# UK Interaction Grammar

> Screens as **workflows**, not DOM collections.

---

## I-UK-001 — Canonical MD attention flow

```text
WHERE LOOK FIRST?     #functions-area (what can I do?)
        ↓
WHAT UNDERSTAND?      Page is maintain-X (list + detail)
        ↓
WHAT SELECT?          Search/filter → click row/tree node
        ↓
WHAT CHANGES?         Right workspace rebinds to selection
        ↓
WHERE LOOK NEXT?      Primary identity fields on detail
        ↓
WHAT ACTION?          Edit → Register (proceed) / Delete (danger) / Export
```

**Evidence:** CMM001, CAS001, CPS016, CPS001, CMM011.

**VALIDATION:** User can name selected record and see matching detail without hunting.

---

## I-UK-002 — Selection must update detail

**RULE:** Selecting a record **must** clearly update the corresponding detail (`data-bind="with: current…"`, `value: currentId`).

**ANTI:** Selection highlight with stale detail; detail that doesn’t reflect selection.

---

## I-UK-003 — New vs edit mode

**RULE:** UK often disables identity keys after insert (`enable: checkInsert`) and uses New/Register/Delete triad in action bar (CPS016).

**FINANCIAL:** Creating an account vs editing — code immutable after save; actions reflect mode.

---

## I-UK-004 — Destructive actions separated

**RULE:** Delete uses `danger` class; often enable-gated on selection; sometimes modal confirm.

**Evidence:** CPS001 delete; CPS016 delete; CMM011 delete.

**FINANCIAL:** Destructive ≠ same visual weight as Save.

---

## I-UK-005 — Utility vs primary actions

**RULE:** Export/print and cross-links (`goout`/`goback`) sit in action bar but do not outrank Register.

**Evidence:** `proceed` class on primary save; export as secondary width button; links float-right (CAS001).

---

## I-UK-006 — Progressive disclosure inside detail

**RULE:** After selection, attribute groups appear via tabs/accordion — user does not see every field at once.

**Evidence:** CMM001 vertical tabs; CAS001 accordion for file permissions.

**WHEN NOT:** Tiny forms (≤8 fields) — tabs add cost.

---

## I-UK-007 — Dialog preserves parent context

**RULE:** Opening a picker/dialog does not destroy Main list selection; closing returns to same context.

**Evidence:** Letter dialogs; `dialogSize` CPS016; CMM001 setting dialog.

---

## I-UK-008 — Empty / no-selection

**RULE:** Detail region still exists but is empty or non-editable until selection; UK does **not** invent KPI wallpaper to fill it.

**FINANCIAL:** Compact empty: “Chọn một dòng…” — not a giant blank hero.

---

## I-UK-009 — Hub interaction

**RULE:** On workflow hubs (CMF001), first interaction is **choose mode** via large buttons → navigate to operational screen.

**FINANCIAL:** Prefer group nav over fake dashboard; if hub exists, buttons = journeys.

---

## I-UK-010 — Tree / hierarchy interaction

**RULE:** Expand/collapse + move up/down/left/right operate on selection structure before detail edit (CMM011).

**FINANCIAL:** Org of cash pools / account trees — structure tools near the tree, not in unrelated panels.

---

## Task hierarchy overlay (all Main screens)

| Class | Interaction treatment |
|-------|----------------------|
| PRIMARY | Owns detail workspace + proceed action |
| SECONDARY | Tabs/accordion inside detail |
| UTILITY | Search, export, help `?`, expand-all |
| DESTRUCTIVE | Danger + enable rules + confirm |

Visual hierarchy **must** match this order.
