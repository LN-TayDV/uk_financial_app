# UK → FN Design Pipeline Prompt (Detail Edition)

> **Cách dùng:** Copy khối `MASTER PROMPT` vào **Agent mode**, thêm block `TARGET` / `TASK` / `MODE` ở cuối.  
> **Khác Factory prompt:** Bắt buộc **MD từng màn trước code**. Hotfix nhanh → [UK_SCREEN_FACTORY_PROMPT.md](./UK_SCREEN_FACTORY_PROMPT.md).

Liên quan: [UK_COM_LAYOUT_GRAMMAR.md](../research/UK_COM_LAYOUT_GRAMMAR.md) · [SCREEN_REBUILD_PLAN.md](./SCREEN_REBUILD_PLAN.md) · [CURRENT_SCREEN_VS_UK.md](../audit/CURRENT_SCREEN_VS_UK.md)

**Phase 0 output (done):** [UK_COM_LAYOUT_GRAMMAR.md](../research/UK_COM_LAYOUT_GRAMMAR.md) · Design index: [docs/screens/README.md](../screens/README.md)

---

## Modes (chọn 1)

| Mode | Task | Output |
|------|------|--------|
| **A** | Phase 0 — UK grammar extract | `docs/research/UK_COM_LAYOUT_GRAMMAR.md` |
| **B** | Phase 1 — Design MD batch | `docs/screens/{ID}/uk-design.md` |
| **C** | Phase 1 + 2 — Single screen E2E | MD then `index.vue` |
| **D** | Full fleet multi-session | §8.4 batch order |
| **E** | Design index + stubs only | `docs/screens/README.md` |

---

## MASTER PROMPT

Copy từ khối dưới vào Agent. Nội đầy đủ gồm:

- §0 Sứ mệnh (Phase 0 → 1 → 2)
- §1 Đường dẫn cố định (UK_VIEW_ROOT, FN_VIEW, docs, dev URLs)
- §2 UK grammar (shell, #functions-area, sidebar, 6 REF screens)
- §3 Map Kinjiro mẫu 1–6 → archetype → FN layout
- §4 Decision tree (task → layout → grid)
- §5 Composition stack (@Bean, getModel, Teleport)
- §6 Command placement (#actions rules)
- §7 Phase 0 steps (NO_CODE)
- §8 Phase 1 — template `uk-design.md` + batch order
- §9 Phase 2 — implement + report template
- §10 Zero tolerance rules
- §11 Validation pipeline
- §12 Mode blocks A–E

**UK REF paths (read-only):**

```
UK_VIEW_ROOT  = ...\uk.com\com.web\...\view
UK_MASTER_ROOT = ...\master
REF-SHELL     = master/base.xhtml
REF-SIDEBAR   = master/sidebarpage.xhtml
REF-MD-01     = view/cas/001/a/index.xhtml
REF-HUB       = view/cps/018/a/index.xhtml
REF-INQUIRY   = view/cps/010/a/index.xhtml
REF-FORM      = view/cmm/001/a/index.xhtml
REF-DIALOG    = master/dialog.xhtml
```

**FN paths:**

```
FN_ROOT       = ...\financial-app\financial-app
FN_VIEW       = {FN_ROOT}\uk.fn\fn.web\...\view
FN_DESIGN     = {FN_ROOT}\docs\screens\{SCREEN_ID}\uk-design.md
```

**Dev:**

```
BE :8082  FE gateway :8085  (127.0.0.1 not localhost)
npm run uk -- run --build
npm run uk -- build --force
python uk.core/scripts/audit_uk_screens.py
```

---

### Template uk-design.md (Phase 1)

Front matter: `screen_id`, `status: draft|approved|implemented`, `uk_reference`, `uk_archetype`, `kinjiro_pattern`, `fn_layout`.

Sections 1–14: Purpose · UK Classification · ASCII regions · UK evidence table · Function bar spec · Content sections · Component inventory · Gap analysis · CSS · Validation · Navigation · Exceptions · Acceptance checklist · Implementation notes.

Full template text: see agent prompt §8.2 in session transcript or request `MODE B` with target screens.

---

### Example mode blocks

**MODE A — Phase 0**

```text
TASK: Phase 0
OUTPUT: docs/research/UK_COM_LAYOUT_GRAMMAR.md
NO_CODE: true
```

**MODE B — Phase 1 batch**

```text
TASK: Phase 1
MODULE: DATA
SCREENS: DATA101_A, DATA102_A, DATA103_A
OUTPUT_DIR: docs/screens/
NO_CODE: true
UPDATE: docs/audit/CURRENT_SCREEN_VS_UK.md
```

**MODE C — Single screen**

```text
TASK: Phase 1 then Phase 2
TARGET: CF101_A
UK_REF: view/cas/001/a/index.xhtml
SKIP_REVIEW: false
```

---

## Ghi chú

| Mục đích | Block |
|----------|-------|
| Refresh grammar | `MODE A` |
| MD cả module | `MODE B` + `MODULE:` |
| 1 màn design → code | `MODE C` + `TARGET:` |
| Toàn fleet | `MODE D` |

Prompt chi tiết đầy đủ (§0–§13) được user cung cấp 2026-08-28; file này là entry point + modes. Grammar SSOT: [UK_COM_LAYOUT_GRAMMAR.md](../research/UK_COM_LAYOUT_GRAMMAR.md).
